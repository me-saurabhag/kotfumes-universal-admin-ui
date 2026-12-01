import ViewBinding from "../utilities/view-binding.js";
import Toast from "../components/toast.js";
import Loader from "../components/loader.js";
/** Shared page lifecycle and form helpers. */
export default class BasePage {
  constructor(options={}) {
    if(typeof options==="string")options={root:typeof document!=="undefined"?(document.querySelector(options)??document):null};
    else if(options?.querySelector)options={root:options};
    this.root=options.root??(typeof document!=="undefined"?document:null);this.view=new ViewBinding(this.root);this.toast=options.toast??Toast;this.loader=options.loader??Loader;this.abortController=new AbortController();this.form=null;this.submitButton=null;
    this.handleHeaderAction=this.handleHeaderAction.bind(this);this.handleProfileAction=this.handleProfileAction.bind(this);this.registerGlobalEvents();
  }
  init(){return true;}
  registerGlobalEvents(){if(typeof document==="undefined")return;document.addEventListener("admin-ui:header-action",this.handleHeaderAction,{signal:this.abortController.signal});document.addEventListener("admin-ui:profile-action",this.handleProfileAction,{signal:this.abortController.signal});}
  on(target,event,callback,options={}){if(!target?.addEventListener||typeof callback!=="function")return false;target.addEventListener(event,callback,{...options,signal:this.abortController.signal});return true;}
  setRoot(root){if(root?.querySelector){this.root=root;this.view=new ViewBinding(root);}return this;}
  query(selector){return this.root?.querySelector(selector)??null;}
  queryAll(selector){return this.root?.querySelectorAll(selector)??[];}
  attachFormHelpers(form,submitButton=null){if(!form?.elements)return false;this.form=form;this.submitButton=submitButton??form.querySelector('button[type="submit"],input[type="submit"]');return true;}
  getFormValues(){return this.form?new ViewBinding(this.form).getFieldValues():{};}
  getFormData(){return this.form&&typeof FormData!=="undefined"?new FormData(this.form):null;}
  getField(name){return this.form?.elements?.namedItem(name)??null;}
  getFieldValue(name,options={}){return this.form?new ViewBinding(this.form).getFieldValue(name,options):null;}
  setFieldValue(name,value){const field=this.getField(name);if(!field)return false;if(typeof RadioNodeList!=="undefined"&&field instanceof RadioNodeList){Array.from(field).forEach(x=>{if(x.type==="radio")x.checked=String(x.value)===String(value);else if(x.type==="checkbox")x.checked=(Array.isArray(value)?value:[value]).map(String).includes(String(x.value));});return true;}if(field.type==="checkbox"){field.checked=typeof value==="boolean"?value:String(field.value)===String(value);return true;}field.value=value??"";return true;}
  clearForm(){if(!this.form)return false;this.form.reset();return true;}
  setFormLoading(loading){const b=this.submitButton;if(!b)return false;const active=Boolean(loading);b.dataset.defaultLabel??=(b.tagName==="INPUT"?b.value:b.textContent.trim());b.disabled=active;b.setAttribute("aria-busy",String(active));const label=b.dataset.loadingLabel||"Please wait...";if(b.tagName==="INPUT")b.value=active?label:b.dataset.defaultLabel;else b.textContent=active?label:b.dataset.defaultLabel;return true;}
  setToast(toast){this.toast=toast??Toast;return this;} setLoader(loader){this.loader=loader??Loader;return this;}
  handleHeaderAction(event){if(event?.detail?.action)this.onHeaderAction(event.detail.action,event);}
  handleProfileAction(event){if(event?.detail?.action)this.onProfileAction(event.detail.action,event);}
  onHeaderAction(){} onProfileAction(){}
  toLabel(value){return String(value??"").replace(/[_-]+/g," ").replace(/\\b\\w/g,c=>c.toUpperCase());}
  destroy(){if(!this.abortController.signal.aborted)this.abortController.abort();}
}
