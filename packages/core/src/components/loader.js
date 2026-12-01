/** Reference-counted full-page loader. */
export default class Loader {
  static element=null; static counter=0;
  static show(title="Please Wait",message="Processing your request..."){
    this.counter++;
    if(typeof document==="undefined"||!document.body)return;
    if(this.element?.isConnected){this.update(title,message);return;}
    const root=document.createElement("div");root.id="uaui-app-loader";root.className="uaui-loader-overlay";
    const card=document.createElement("div");card.className="uaui-loader-card";
    const spinner=document.createElement("div");spinner.className="spinner-border text-success";spinner.setAttribute("role","status");spinner.setAttribute("aria-label","Loading");
    const heading=document.createElement("div");heading.className="uaui-loader-title";heading.textContent=String(title);
    const text=document.createElement("div");text.className="uaui-loader-message";text.textContent=String(message);
    card.append(spinner,heading,text);root.append(card);document.body.style.overflow="hidden";document.body.append(root);this.element=root;
  }
  static update(title=null,message=null){if(!this.element)return;if(title!==null)this.element.querySelector(".uaui-loader-title").textContent=String(title);if(message!==null)this.element.querySelector(".uaui-loader-message").textContent=String(message);}
  static dismiss(){if(this.counter>0)this.counter--;if(this.counter!==0||!this.element)return;const el=this.element;this.element=null;if(typeof document!=="undefined"&&document.body)document.body.style.overflow="";el.remove();}
  static reset(){this.counter=0;this.element?.remove();this.element=null;if(typeof document!=="undefined"&&document.body)document.body.style.overflow="";}
}
