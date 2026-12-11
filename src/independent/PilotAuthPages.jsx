import { useEffect, useRef, useState } from "react";
import { LogIn, ShieldCheck } from "lucide-react";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { safeReturnTo } from "@/lib/authReturnTo";
import { getPilotRuntime } from "./bindings.js";

const pilotNote = "Independent development pilot · synthetic data only";
const unavailable = "This account flow is not enabled in the pilot. The existing Base44 application is unchanged.";
function finish(result, destination) {
  if (result?.error?.type === "mfa_required") {
    window.location.replace("/mfa?returnTo=" + encodeURIComponent(destination));
    return;
  }
  if (!result?.user?.id || result.error) throw new Error("A verified sign-in is required");
  window.location.replace(destination);
}
function AccountForm({register=false}) {
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [code,setCode]=useState("");
  const [verify,setVerify]=useState(false);
  const [busy,setBusy]=useState(false);
  const [message,setMessage]=useState("");
  const [error,setError]=useState("");
  const running=useRef(false);
  async function submit(e) {
    e.preventDefault();
    if(running.current)return;
    running.current=true;setBusy(true);setError("");setMessage("");
    try {
      const {sessionService}=getPilotRuntime();
      if(verify){
        finish(await sessionService.verifyEmail(email,code),safeReturnTo());
      }else if(register){
        const state=await sessionService.register(email,password);
        setPassword("");
        if(state.confirmationRequired){
          setVerify(true);
          setMessage("Enter the verification code sent to your email. The development project must use a code-based confirmation template.");
        }else{
          finish(await sessionService.resolve(),safeReturnTo());
        }
      }else{
        const state=await sessionService.signIn(email,password);
        setPassword("");
        finish(state,safeReturnTo());
      }
    }catch(err){setError(err?.message || "Unable to complete sign-in");}
    finally{running.current=false;setBusy(false);}
  }
  async function resend(){
    if(running.current)return;
    running.current=true;setBusy(true);setError("");setMessage("");
    try{await getPilotRuntime().sessionService.resendEmail(email);setMessage("If available, a new confirmation code has been requested.");}
    catch(err){setError(err?.message || "Unable to request code");}
    finally{running.current=false;setBusy(false);}
  }
  return <AuthLayout icon={LogIn} title={verify?"Verify your email":register?"Create a test account":"Welcome back"} subtitle={pilotNote}>
    {error && <p role="alert" className="mb-3 text-sm text-destructive">{error}</p>}
    {message && <p role="status" className="mb-3 text-sm text-muted-foreground">{message}</p>}
    <form className="space-y-4" onSubmit={submit}>
      <div><Label htmlFor="pilot-email">Email</Label><Input id="pilot-email" type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} disabled={verify||busy} required /></div>
      {verify?<div><Label htmlFor="pilot-code">Email verification code</Label><Input id="pilot-code" inputMode="numeric" autoComplete="one-time-code" value={code} onChange={e=>setCode(e.target.value)} required disabled={busy}/></div>:
      <div><Label htmlFor="pilot-password">Password</Label><Input id="pilot-password" type="password" autoComplete={register?"new-password":"current-password"} value={password} onChange={e=>setPassword(e.target.value)} required minLength={register?12:undefined} disabled={busy}/></div>}
      <Button className="w-full" type="submit" disabled={busy}>{busy?"Working…":verify?"Verify":register?"Create account":"Sign in"}</Button>
      {verify&&<Button className="w-full" type="button" variant="outline" onClick={resend} disabled={busy}>Request another code</Button>}
    </form>
    <p className="mt-5 text-sm"><a className="underline" href={(register?"/login":"/register")+"?returnTo="+encodeURIComponent(safeReturnTo())}>{register?"Return to sign in":"Create a test account"}</a></p>
    <p className="mt-4 text-xs text-muted-foreground">Social sign-in, password recovery and factor management are unavailable in this local pilot.</p>
  </AuthLayout>;
}
export function LoginPage(){return <AccountForm/>;}
export function RegisterPage(){return <AccountForm register/>;}
export function ForgotPasswordPage(){return <Unavailable title="Password recovery"/>;}
export function ResetPasswordPage(){return <Unavailable title="Reset password"/>;}
function Unavailable({title}){
  return <AuthLayout icon={ShieldCheck} title={title} subtitle={pilotNote}><p>{unavailable}</p><a className="mt-4 block underline" href="/login">Return to sign in</a></AuthLayout>;
}
export function MfaPage(){
  const [factors,setFactors]=useState([]);
  const [selected,setSelected]=useState("");
  const [code,setCode]=useState("");
  const [error,setError]=useState("");
  const [busy,setBusy]=useState(true);
  const [needsChallenge,setNeedsChallenge]=useState(false);
  const running=useRef(false);
  useEffect(()=>{
    let active=true;
    (async()=>{
      try{
        const service=getPilotRuntime().sessionService;
        const state=await service.resolve();
        if(!active)return;
        if(state?.error?.type!=="mfa_required")return;
        const data=await service.listFactors();
        if(!active)return;
        const available=(data?.all??[]).filter(f=>f.status==="verified"&&f.factor_type==="totp");
        setFactors(available);setSelected(available[0]?.id??"");setNeedsChallenge(true);
        if(!available.length)setError("No supported verified authenticator is available for this test account.");
      }catch(err){if(active)setError(err?.message||"Unable to load verification");}
      finally{if(active)setBusy(false);}
    })();
    return ()=>{active=false;};
  },[]);
  async function submit(e){
    e.preventDefault();if(running.current)return;
    running.current=true;setBusy(true);setError("");
    try{
      if(!selected||!/^\d{6}$/.test(code))throw new Error("Enter a six-digit authenticator code");
      finish(await getPilotRuntime().accountFlows.confirmAuthenticator(selected,code),safeReturnTo());
    }catch(err){setError(err?.message||"Verification failed");}
    finally{running.current=false;setBusy(false);}
  }
  return <AuthLayout icon={ShieldCheck} title="Verify your sign-in" subtitle={pilotNote}>
    {error&&<p role="alert" className="mb-3 text-sm text-destructive">{error}</p>}
    {needsChallenge&&factors.length>0?<form className="space-y-4" onSubmit={submit}>
      <Label htmlFor="pilot-factor">Authenticator</Label>
      <select id="pilot-factor" className="w-full rounded border bg-background p-2" value={selected} onChange={e=>setSelected(e.target.value)} disabled={busy}>{factors.map((f,i)=><option key={f.id} value={f.id}>{f.friendly_name||"Authenticator "+(i+1)}</option>)}</select>
      <Label htmlFor="pilot-mfa-code">Authenticator code</Label><Input id="pilot-mfa-code" inputMode="numeric" autoComplete="one-time-code" value={code} onChange={e=>setCode(e.target.value)} maxLength={6} required disabled={busy}/>
      <Button className="w-full" type="submit" disabled={busy}>Verify</Button>
    </form>:!busy&&<p className="text-sm">{unavailable}</p>}
    <Button className="mt-4 w-full" type="button" variant="outline" onClick={async()=>{try{await getPilotRuntime().sessionService.logout();}catch(err){setError(err?.message||"Sign-out failed");}}} disabled={busy}>Sign out</Button>
  </AuthLayout>;
}
