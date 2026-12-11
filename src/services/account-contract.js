// Compatibility account operations. Keep existing Base44 login flows until cutover.
export function createBase44AccountService(auth) {
  if(!auth)throw new TypeError("Auth provider required");
  return Object.freeze({
    register:(input)=>auth.register(input),
    verifyOtp:(input)=>auth.verifyOtp(input),
    setToken:(token)=>auth.setToken(token),
    resendOtp:(email)=>auth.resendOtp(email),
    resetPasswordRequest:(email)=>auth.resetPasswordRequest(email),
    resetPassword:(input)=>auth.resetPassword(input),
    loginWithProvider:(provider,returnTo)=>auth.loginWithProvider(provider,returnTo)
  });
}
