/** Accessible DOM toast notifications; no Bootstrap JS dependency. */
export default class Toast {
  static container = null; static sequence = 0; static timers = new Map();
  static success(message,title="Success",duration=3500){return this.show("success",message,title,duration);}
  static info(message,title="Information",duration=3500){return this.show("info",message,title,duration);}
  static warning(message,title="Warning",duration=4500){return this.show("warning",message,title,duration);}
  static error(message,title="Something went wrong",duration=5000){return this.show("error",message,title,duration);}
  static failed(message,title="Failed",duration=5000){return this.error(message,title,duration);}
  static show(type,message,title="",duration=3500){
    if(typeof document==="undefined"||!document.body)return null;
    const kind=["success","info","warning","error"].includes(type)?type:"info", id=++this.sequence;
    const node=document.createElement("section"); node.className=`uaui-toast uaui-toast--${kind}`; node.dataset.toastId=String(id);
    node.setAttribute("role",kind==="error"?"alert":"status"); node.setAttribute("aria-live",kind==="error"?"assertive":"polite");
    const content=document.createElement("div"); content.className="uaui-toast__content";
    if(title){const h=document.createElement("strong");h.textContent=String(title);content.append(h);}
    const p=document.createElement("div");p.textContent=String(message??"");content.append(p);
    const close=document.createElement("button");close.type="button";close.className="uaui-toast__close";close.setAttribute("aria-label","Dismiss notification");close.textContent="×";close.addEventListener("click",()=>this.dismiss(id));
    node.append(content,close); this.getContainer().append(node);
    if(typeof requestAnimationFrame==="function")requestAnimationFrame(()=>node.classList.add("is-visible"));else node.classList.add("is-visible");
    const ms=Number(duration);if(Number.isFinite(ms)&&ms>0)this.timers.set(id,setTimeout(()=>this.dismiss(id),ms));
    return id;
  }
  static getContainer(){if(this.container?.isConnected)return this.container;const el=document.createElement("div");el.className="uaui-toast-container";el.setAttribute("aria-label","Notifications");document.body.append(el);this.container=el;return el;}
  static dismiss(id){const el=document.querySelector(`[data-toast-id="${String(id)}"]`),timer=this.timers.get(id);if(timer)clearTimeout(timer);this.timers.delete(id);if(!el)return;el.classList.remove("is-visible");setTimeout(()=>el.remove(),220);}
  static clear(){this.timers.forEach(clearTimeout);this.timers.clear();this.container?.replaceChildren();}
}
