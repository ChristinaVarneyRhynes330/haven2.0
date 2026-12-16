export const ENVIRONMENTS=Object.freeze([
 {to:"/academy",label:"Academy",verb:"Learn",description:"Explore knowledge, deepen understanding and connect what you discover."},
 {to:"/",label:"Headquarters",verb:"Understand",description:"See your life as a connected whole. Choose where your attention belongs."},
 {to:"/execution",label:"Execution",verb:"Build",description:"Return to your work, preserve your ideas and turn understanding into action."}
]);
export function wrapRoom(i){return ((i%3)+3)%3;}
export function roomPosition(index,active){return wrapRoom(index-active+1)-1;}
export function environmentForPath(path){
 if(["/academy","/learn","/program","/research"].some(p=>path===p||path.startsWith(p+"/")))return 0;
 if(["/execution","/projects","/tasks","/focus"].some(p=>path===p||path.startsWith(p+"/")))return 2;
 return 1;
}
export function gestureIntent(dx,dy){
 if(Math.max(Math.abs(dx),Math.abs(dy))<12)return "pending";
 if(Math.abs(dy)>Math.abs(dx))return "vertical";
 if(Math.abs(dx)>Math.abs(dy)*1.25)return "horizontal";
 return "pending";
}
export function finishSwipe(active,dx,width,cancelled=false){
 if(cancelled||Math.abs(dx)<Math.max(45,Math.min(100,width*.12)))return active;
 return wrapRoom(active+(dx<0?1:-1));
}

// Selecting the current room closes the portal without replacing the mounted route.
export function entryRoute(path,room){return environmentForPath(path)===room?path:ENVIRONMENTS[room].to;}
