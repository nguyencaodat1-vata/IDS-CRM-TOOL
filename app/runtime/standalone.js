/* IDS CRM standalone production engine compiled from worker/standalone.ts */
var Wa=Object.defineProperty;var Va=(t,e)=>{for(var n in e)Wa(t,n,{get:e[n],enumerable:!0})};var Nt={};function En(t){Nt=t||{}}var J=new Proxy({},{get(t,e){return Nt?.[e]},set(t,e,n){return Nt&&(Nt[e]=n),!0}});var Y={directory:[],sales:{},pco:[],inv:{}};var u={};Va(u,{BRAND:()=>wr,DIRTY:()=>Oe,EMPTY_PATH:()=>Qa,INVALID:()=>N,NEVER:()=>ro,OK:()=>te,ParseStatus:()=>ee,Schema:()=>L,ZodAny:()=>Ce,ZodArray:()=>ve,ZodBigInt:()=>Le,ZodBoolean:()=>Pe,ZodBranded:()=>yt,ZodCatch:()=>Ve,ZodDate:()=>Me,ZodDefault:()=>We,ZodDiscriminatedUnion:()=>It,ZodEffects:()=>ce,ZodEnum:()=>qe,ZodError:()=>ae,ZodFirstPartyTypeKind:()=>D,ZodFunction:()=>$t,ZodIntersection:()=>ze,ZodIssueCode:()=>m,ZodLazy:()=>Ue,ZodLiteral:()=>Be,ZodMap:()=>at,ZodNaN:()=>ot,ZodNativeEnum:()=>Ge,ZodNever:()=>de,ZodNull:()=>Fe,ZodNullable:()=>me,ZodNumber:()=>$e,ZodObject:()=>re,ZodOptional:()=>se,ZodParsedType:()=>w,ZodPipeline:()=>vt,ZodPromise:()=>Ee,ZodReadonly:()=>Ke,ZodRecord:()=>Ot,ZodSchema:()=>L,ZodSet:()=>rt,ZodString:()=>Te,ZodSymbol:()=>tt,ZodTransformer:()=>ce,ZodTuple:()=>pe,ZodType:()=>L,ZodUndefined:()=>je,ZodUnion:()=>He,ZodUnknown:()=>ye,ZodVoid:()=>nt,addIssueToContext:()=>b,any:()=>Nr,array:()=>Or,bigint:()=>Tr,boolean:()=>Mn,coerce:()=>ao,custom:()=>$n,date:()=>Cr,datetimeRegex:()=>In,defaultErrorMap:()=>fe,discriminatedUnion:()=>Mr,effect:()=>Zr,enum:()=>Wr,function:()=>Br,getErrorMap:()=>Qe,getParsedType:()=>ue,instanceof:()=>kr,intersection:()=>jr,isAborted:()=>Dt,isAsync:()=>Ye,isDirty:()=>At,isValid:()=>Se,late:()=>xr,lazy:()=>qr,literal:()=>Gr,makeIssue:()=>bt,map:()=>zr,nan:()=>Sr,nativeEnum:()=>Vr,never:()=>Ar,null:()=>Rr,nullable:()=>Xr,number:()=>Pn,object:()=>$r,objectUtil:()=>tn,oboolean:()=>no,onumber:()=>to,optional:()=>Jr,ostring:()=>eo,pipeline:()=>Yr,preprocess:()=>Qr,promise:()=>Kr,quotelessJson:()=>Za,record:()=>Hr,set:()=>Ur,setErrorMap:()=>Xa,strictObject:()=>Lr,string:()=>Ln,symbol:()=>Er,transformer:()=>Zr,tuple:()=>Fr,undefined:()=>_r,union:()=>Pr,unknown:()=>Dr,util:()=>j,void:()=>Ir});var j;(function(t){t.assertEqual=r=>{};function e(r){}t.assertIs=e;function n(r){throw new Error}t.assertNever=n,t.arrayToEnum=r=>{let o={};for(let s of r)o[s]=s;return o},t.getValidEnumValues=r=>{let o=t.objectKeys(r).filter(i=>typeof r[r[i]]!="number"),s={};for(let i of o)s[i]=r[i];return t.objectValues(s)},t.objectValues=r=>t.objectKeys(r).map(function(o){return r[o]}),t.objectKeys=typeof Object.keys=="function"?r=>Object.keys(r):r=>{let o=[];for(let s in r)Object.prototype.hasOwnProperty.call(r,s)&&o.push(s);return o},t.find=(r,o)=>{for(let s of r)if(o(s))return s},t.isInteger=typeof Number.isInteger=="function"?r=>Number.isInteger(r):r=>typeof r=="number"&&Number.isFinite(r)&&Math.floor(r)===r;function a(r,o=" | "){return r.map(s=>typeof s=="string"?`'${s}'`:s).join(o)}t.joinValues=a,t.jsonStringifyReplacer=(r,o)=>typeof o=="bigint"?o.toString():o})(j||(j={}));var tn;(function(t){t.mergeShapes=(e,n)=>({...e,...n})})(tn||(tn={}));var w=j.arrayToEnum(["string","nan","number","integer","float","boolean","date","bigint","symbol","function","undefined","null","array","object","unknown","promise","void","never","map","set"]),ue=t=>{switch(typeof t){case"undefined":return w.undefined;case"string":return w.string;case"number":return Number.isNaN(t)?w.nan:w.number;case"boolean":return w.boolean;case"function":return w.function;case"bigint":return w.bigint;case"symbol":return w.symbol;case"object":return Array.isArray(t)?w.array:t===null?w.null:t.then&&typeof t.then=="function"&&t.catch&&typeof t.catch=="function"?w.promise:typeof Map<"u"&&t instanceof Map?w.map:typeof Set<"u"&&t instanceof Set?w.set:typeof Date<"u"&&t instanceof Date?w.date:w.object;default:return w.unknown}};var m=j.arrayToEnum(["invalid_type","invalid_literal","custom","invalid_union","invalid_union_discriminator","invalid_enum_value","unrecognized_keys","invalid_arguments","invalid_return_type","invalid_date","invalid_string","too_small","too_big","invalid_intersection_types","not_multiple_of","not_finite"]),Za=t=>JSON.stringify(t,null,2).replace(/"([^"]+)":/g,"$1:"),ae=class t extends Error{get errors(){return this.issues}constructor(e){super(),this.issues=[],this.addIssue=a=>{this.issues=[...this.issues,a]},this.addIssues=(a=[])=>{this.issues=[...this.issues,...a]};let n=new.target.prototype;Object.setPrototypeOf?Object.setPrototypeOf(this,n):this.__proto__=n,this.name="ZodError",this.issues=e}format(e){let n=e||function(o){return o.message},a={_errors:[]},r=o=>{for(let s of o.issues)if(s.code==="invalid_union")s.unionErrors.map(r);else if(s.code==="invalid_return_type")r(s.returnTypeError);else if(s.code==="invalid_arguments")r(s.argumentsError);else if(s.path.length===0)a._errors.push(n(s));else{let i=a,c=0;for(;c<s.path.length;){let d=s.path[c];c===s.path.length-1?(i[d]=i[d]||{_errors:[]},i[d]._errors.push(n(s))):i[d]=i[d]||{_errors:[]},i=i[d],c++}}};return r(this),a}static assert(e){if(!(e instanceof t))throw new Error(`Not a ZodError: ${e}`)}toString(){return this.message}get message(){return JSON.stringify(this.issues,j.jsonStringifyReplacer,2)}get isEmpty(){return this.issues.length===0}flatten(e=n=>n.message){let n={},a=[];for(let r of this.issues)if(r.path.length>0){let o=r.path[0];n[o]=n[o]||[],n[o].push(e(r))}else a.push(e(r));return{formErrors:a,fieldErrors:n}}get formErrors(){return this.flatten()}};ae.create=t=>new ae(t);var Ja=(t,e)=>{let n;switch(t.code){case m.invalid_type:t.received===w.undefined?n="Required":n=`Expected ${t.expected}, received ${t.received}`;break;case m.invalid_literal:n=`Invalid literal value, expected ${JSON.stringify(t.expected,j.jsonStringifyReplacer)}`;break;case m.unrecognized_keys:n=`Unrecognized key(s) in object: ${j.joinValues(t.keys,", ")}`;break;case m.invalid_union:n="Invalid input";break;case m.invalid_union_discriminator:n=`Invalid discriminator value. Expected ${j.joinValues(t.options)}`;break;case m.invalid_enum_value:n=`Invalid enum value. Expected ${j.joinValues(t.options)}, received '${t.received}'`;break;case m.invalid_arguments:n="Invalid function arguments";break;case m.invalid_return_type:n="Invalid function return type";break;case m.invalid_date:n="Invalid date";break;case m.invalid_string:typeof t.validation=="object"?"includes"in t.validation?(n=`Invalid input: must include "${t.validation.includes}"`,typeof t.validation.position=="number"&&(n=`${n} at one or more positions greater than or equal to ${t.validation.position}`)):"startsWith"in t.validation?n=`Invalid input: must start with "${t.validation.startsWith}"`:"endsWith"in t.validation?n=`Invalid input: must end with "${t.validation.endsWith}"`:j.assertNever(t.validation):t.validation!=="regex"?n=`Invalid ${t.validation}`:n="Invalid";break;case m.too_small:t.type==="array"?n=`Array must contain ${t.exact?"exactly":t.inclusive?"at least":"more than"} ${t.minimum} element(s)`:t.type==="string"?n=`String must contain ${t.exact?"exactly":t.inclusive?"at least":"over"} ${t.minimum} character(s)`:t.type==="number"?n=`Number must be ${t.exact?"exactly equal to ":t.inclusive?"greater than or equal to ":"greater than "}${t.minimum}`:t.type==="bigint"?n=`Number must be ${t.exact?"exactly equal to ":t.inclusive?"greater than or equal to ":"greater than "}${t.minimum}`:t.type==="date"?n=`Date must be ${t.exact?"exactly equal to ":t.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(t.minimum))}`:n="Invalid input";break;case m.too_big:t.type==="array"?n=`Array must contain ${t.exact?"exactly":t.inclusive?"at most":"less than"} ${t.maximum} element(s)`:t.type==="string"?n=`String must contain ${t.exact?"exactly":t.inclusive?"at most":"under"} ${t.maximum} character(s)`:t.type==="number"?n=`Number must be ${t.exact?"exactly":t.inclusive?"less than or equal to":"less than"} ${t.maximum}`:t.type==="bigint"?n=`BigInt must be ${t.exact?"exactly":t.inclusive?"less than or equal to":"less than"} ${t.maximum}`:t.type==="date"?n=`Date must be ${t.exact?"exactly":t.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(t.maximum))}`:n="Invalid input";break;case m.custom:n="Invalid input";break;case m.invalid_intersection_types:n="Intersection results could not be merged";break;case m.not_multiple_of:n=`Number must be a multiple of ${t.multipleOf}`;break;case m.not_finite:n="Number must be finite";break;default:n=e.defaultError,j.assertNever(t)}return{message:n}},fe=Ja;var _n=fe;function Xa(t){_n=t}function Qe(){return _n}var bt=t=>{let{data:e,path:n,errorMaps:a,issueData:r}=t,o=[...n,...r.path||[]],s={...r,path:o};if(r.message!==void 0)return{...r,path:o,message:r.message};let i="",c=a.filter(d=>!!d).slice().reverse();for(let d of c)i=d(s,{data:e,defaultError:i}).message;return{...r,path:o,message:i}},Qa=[];function b(t,e){let n=Qe(),a=bt({issueData:e,data:t.data,path:t.path,errorMaps:[t.common.contextualErrorMap,t.schemaErrorMap,n,n===fe?void 0:fe].filter(r=>!!r)});t.common.issues.push(a)}var ee=class t{constructor(){this.value="valid"}dirty(){this.value==="valid"&&(this.value="dirty")}abort(){this.value!=="aborted"&&(this.value="aborted")}static mergeArray(e,n){let a=[];for(let r of n){if(r.status==="aborted")return N;r.status==="dirty"&&e.dirty(),a.push(r.value)}return{status:e.value,value:a}}static async mergeObjectAsync(e,n){let a=[];for(let r of n){let o=await r.key,s=await r.value;a.push({key:o,value:s})}return t.mergeObjectSync(e,a)}static mergeObjectSync(e,n){let a={};for(let r of n){let{key:o,value:s}=r;if(o.status==="aborted"||s.status==="aborted")return N;o.status==="dirty"&&e.dirty(),s.status==="dirty"&&e.dirty(),o.value!=="__proto__"&&(typeof s.value<"u"||r.alwaysSet)&&(a[o.value]=s.value)}return{status:e.value,value:a}}},N=Object.freeze({status:"aborted"}),Oe=t=>({status:"dirty",value:t}),te=t=>({status:"valid",value:t}),Dt=t=>t.status==="aborted",At=t=>t.status==="dirty",Se=t=>t.status==="valid",Ye=t=>typeof Promise<"u"&&t instanceof Promise;var S;(function(t){t.errToObj=e=>typeof e=="string"?{message:e}:e||{},t.toString=e=>typeof e=="string"?e:e?.message})(S||(S={}));var ie=class{constructor(e,n,a,r){this._cachedPath=[],this.parent=e,this.data=n,this._path=a,this._key=r}get path(){return this._cachedPath.length||(Array.isArray(this._key)?this._cachedPath.push(...this._path,...this._key):this._cachedPath.push(...this._path,this._key)),this._cachedPath}},Rn=(t,e)=>{if(Se(e))return{success:!0,data:e.value};if(!t.common.issues.length)throw new Error("Validation failed but no issues detected.");return{success:!1,get error(){if(this._error)return this._error;let n=new ae(t.common.issues);return this._error=n,this._error}}};function $(t){if(!t)return{};let{errorMap:e,invalid_type_error:n,required_error:a,description:r}=t;if(e&&(n||a))throw new Error(`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`);return e?{errorMap:e,description:r}:{errorMap:(s,i)=>{let{message:c}=t;return s.code==="invalid_enum_value"?{message:c??i.defaultError}:typeof i.data>"u"?{message:c??a??i.defaultError}:s.code!=="invalid_type"?{message:i.defaultError}:{message:c??n??i.defaultError}},description:r}}var L=class{get description(){return this._def.description}_getType(e){return ue(e.data)}_getOrReturnCtx(e,n){return n||{common:e.parent.common,data:e.data,parsedType:ue(e.data),schemaErrorMap:this._def.errorMap,path:e.path,parent:e.parent}}_processInputParams(e){return{status:new ee,ctx:{common:e.parent.common,data:e.data,parsedType:ue(e.data),schemaErrorMap:this._def.errorMap,path:e.path,parent:e.parent}}}_parseSync(e){let n=this._parse(e);if(Ye(n))throw new Error("Synchronous parse encountered promise.");return n}_parseAsync(e){let n=this._parse(e);return Promise.resolve(n)}parse(e,n){let a=this.safeParse(e,n);if(a.success)return a.data;throw a.error}safeParse(e,n){let a={common:{issues:[],async:n?.async??!1,contextualErrorMap:n?.errorMap},path:n?.path||[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:ue(e)},r=this._parseSync({data:e,path:a.path,parent:a});return Rn(a,r)}"~validate"(e){let n={common:{issues:[],async:!!this["~standard"].async},path:[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:ue(e)};if(!this["~standard"].async)try{let a=this._parseSync({data:e,path:[],parent:n});return Se(a)?{value:a.value}:{issues:n.common.issues}}catch(a){a?.message?.toLowerCase()?.includes("encountered")&&(this["~standard"].async=!0),n.common={issues:[],async:!0}}return this._parseAsync({data:e,path:[],parent:n}).then(a=>Se(a)?{value:a.value}:{issues:n.common.issues})}async parseAsync(e,n){let a=await this.safeParseAsync(e,n);if(a.success)return a.data;throw a.error}async safeParseAsync(e,n){let a={common:{issues:[],contextualErrorMap:n?.errorMap,async:!0},path:n?.path||[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:ue(e)},r=this._parse({data:e,path:a.path,parent:a}),o=await(Ye(r)?r:Promise.resolve(r));return Rn(a,o)}refine(e,n){let a=r=>typeof n=="string"||typeof n>"u"?{message:n}:typeof n=="function"?n(r):n;return this._refinement((r,o)=>{let s=e(r),i=()=>o.addIssue({code:m.custom,...a(r)});return typeof Promise<"u"&&s instanceof Promise?s.then(c=>c?!0:(i(),!1)):s?!0:(i(),!1)})}refinement(e,n){return this._refinement((a,r)=>e(a)?!0:(r.addIssue(typeof n=="function"?n(a,r):n),!1))}_refinement(e){return new ce({schema:this,typeName:D.ZodEffects,effect:{type:"refinement",refinement:e}})}superRefine(e){return this._refinement(e)}constructor(e){this.spa=this.safeParseAsync,this._def=e,this.parse=this.parse.bind(this),this.safeParse=this.safeParse.bind(this),this.parseAsync=this.parseAsync.bind(this),this.safeParseAsync=this.safeParseAsync.bind(this),this.spa=this.spa.bind(this),this.refine=this.refine.bind(this),this.refinement=this.refinement.bind(this),this.superRefine=this.superRefine.bind(this),this.optional=this.optional.bind(this),this.nullable=this.nullable.bind(this),this.nullish=this.nullish.bind(this),this.array=this.array.bind(this),this.promise=this.promise.bind(this),this.or=this.or.bind(this),this.and=this.and.bind(this),this.transform=this.transform.bind(this),this.brand=this.brand.bind(this),this.default=this.default.bind(this),this.catch=this.catch.bind(this),this.describe=this.describe.bind(this),this.pipe=this.pipe.bind(this),this.readonly=this.readonly.bind(this),this.isNullable=this.isNullable.bind(this),this.isOptional=this.isOptional.bind(this),this["~standard"]={version:1,vendor:"zod",validate:n=>this["~validate"](n)}}optional(){return se.create(this,this._def)}nullable(){return me.create(this,this._def)}nullish(){return this.nullable().optional()}array(){return ve.create(this)}promise(){return Ee.create(this,this._def)}or(e){return He.create([this,e],this._def)}and(e){return ze.create(this,e,this._def)}transform(e){return new ce({...$(this._def),schema:this,typeName:D.ZodEffects,effect:{type:"transform",transform:e}})}default(e){let n=typeof e=="function"?e:()=>e;return new We({...$(this._def),innerType:this,defaultValue:n,typeName:D.ZodDefault})}brand(){return new yt({typeName:D.ZodBranded,type:this,...$(this._def)})}catch(e){let n=typeof e=="function"?e:()=>e;return new Ve({...$(this._def),innerType:this,catchValue:n,typeName:D.ZodCatch})}describe(e){let n=this.constructor;return new n({...this._def,description:e})}pipe(e){return vt.create(this,e)}readonly(){return Ke.create(this)}isOptional(){return this.safeParse(void 0).success}isNullable(){return this.safeParse(null).success}},Ya=/^c[^\s-]{8,}$/i,er=/^[0-9a-z]+$/,tr=/^[0-9A-HJKMNP-TV-Z]{26}$/i,nr=/^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,ar=/^[a-z0-9_-]{21}$/i,rr=/^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/,or=/^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,sr=/^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i,ir="^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$",nn,cr=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,dr=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/,lr=/^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/,ur=/^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,pr=/^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,mr=/^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/,Dn="((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",hr=new RegExp(`^${Dn}$`);function An(t){let e="[0-5]\\d";t.precision?e=`${e}\\.\\d{${t.precision}}`:t.precision==null&&(e=`${e}(\\.\\d+)?`);let n=t.precision?"+":"?";return`([01]\\d|2[0-3]):[0-5]\\d(:${e})${n}`}function gr(t){return new RegExp(`^${An(t)}$`)}function In(t){let e=`${Dn}T${An(t)}`,n=[];return n.push(t.local?"Z?":"Z"),t.offset&&n.push("([+-]\\d{2}:?\\d{2})"),e=`${e}(${n.join("|")})`,new RegExp(`^${e}$`)}function fr(t,e){return!!((e==="v4"||!e)&&cr.test(t)||(e==="v6"||!e)&&lr.test(t))}function br(t,e){if(!rr.test(t))return!1;try{let[n]=t.split(".");if(!n)return!1;let a=n.replace(/-/g,"+").replace(/_/g,"/").padEnd(n.length+(4-n.length%4)%4,"="),r=JSON.parse(atob(a));return!(typeof r!="object"||r===null||"typ"in r&&r?.typ!=="JWT"||!r.alg||e&&r.alg!==e)}catch{return!1}}function yr(t,e){return!!((e==="v4"||!e)&&dr.test(t)||(e==="v6"||!e)&&ur.test(t))}var Te=class t extends L{_parse(e){if(this._def.coerce&&(e.data=String(e.data)),this._getType(e)!==w.string){let o=this._getOrReturnCtx(e);return b(o,{code:m.invalid_type,expected:w.string,received:o.parsedType}),N}let a=new ee,r;for(let o of this._def.checks)if(o.kind==="min")e.data.length<o.value&&(r=this._getOrReturnCtx(e,r),b(r,{code:m.too_small,minimum:o.value,type:"string",inclusive:!0,exact:!1,message:o.message}),a.dirty());else if(o.kind==="max")e.data.length>o.value&&(r=this._getOrReturnCtx(e,r),b(r,{code:m.too_big,maximum:o.value,type:"string",inclusive:!0,exact:!1,message:o.message}),a.dirty());else if(o.kind==="length"){let s=e.data.length>o.value,i=e.data.length<o.value;(s||i)&&(r=this._getOrReturnCtx(e,r),s?b(r,{code:m.too_big,maximum:o.value,type:"string",inclusive:!0,exact:!0,message:o.message}):i&&b(r,{code:m.too_small,minimum:o.value,type:"string",inclusive:!0,exact:!0,message:o.message}),a.dirty())}else if(o.kind==="email")sr.test(e.data)||(r=this._getOrReturnCtx(e,r),b(r,{validation:"email",code:m.invalid_string,message:o.message}),a.dirty());else if(o.kind==="emoji")nn||(nn=new RegExp(ir,"u")),nn.test(e.data)||(r=this._getOrReturnCtx(e,r),b(r,{validation:"emoji",code:m.invalid_string,message:o.message}),a.dirty());else if(o.kind==="uuid")nr.test(e.data)||(r=this._getOrReturnCtx(e,r),b(r,{validation:"uuid",code:m.invalid_string,message:o.message}),a.dirty());else if(o.kind==="nanoid")ar.test(e.data)||(r=this._getOrReturnCtx(e,r),b(r,{validation:"nanoid",code:m.invalid_string,message:o.message}),a.dirty());else if(o.kind==="cuid")Ya.test(e.data)||(r=this._getOrReturnCtx(e,r),b(r,{validation:"cuid",code:m.invalid_string,message:o.message}),a.dirty());else if(o.kind==="cuid2")er.test(e.data)||(r=this._getOrReturnCtx(e,r),b(r,{validation:"cuid2",code:m.invalid_string,message:o.message}),a.dirty());else if(o.kind==="ulid")tr.test(e.data)||(r=this._getOrReturnCtx(e,r),b(r,{validation:"ulid",code:m.invalid_string,message:o.message}),a.dirty());else if(o.kind==="url")try{new URL(e.data)}catch{r=this._getOrReturnCtx(e,r),b(r,{validation:"url",code:m.invalid_string,message:o.message}),a.dirty()}else o.kind==="regex"?(o.regex.lastIndex=0,o.regex.test(e.data)||(r=this._getOrReturnCtx(e,r),b(r,{validation:"regex",code:m.invalid_string,message:o.message}),a.dirty())):o.kind==="trim"?e.data=e.data.trim():o.kind==="includes"?e.data.includes(o.value,o.position)||(r=this._getOrReturnCtx(e,r),b(r,{code:m.invalid_string,validation:{includes:o.value,position:o.position},message:o.message}),a.dirty()):o.kind==="toLowerCase"?e.data=e.data.toLowerCase():o.kind==="toUpperCase"?e.data=e.data.toUpperCase():o.kind==="startsWith"?e.data.startsWith(o.value)||(r=this._getOrReturnCtx(e,r),b(r,{code:m.invalid_string,validation:{startsWith:o.value},message:o.message}),a.dirty()):o.kind==="endsWith"?e.data.endsWith(o.value)||(r=this._getOrReturnCtx(e,r),b(r,{code:m.invalid_string,validation:{endsWith:o.value},message:o.message}),a.dirty()):o.kind==="datetime"?In(o).test(e.data)||(r=this._getOrReturnCtx(e,r),b(r,{code:m.invalid_string,validation:"datetime",message:o.message}),a.dirty()):o.kind==="date"?hr.test(e.data)||(r=this._getOrReturnCtx(e,r),b(r,{code:m.invalid_string,validation:"date",message:o.message}),a.dirty()):o.kind==="time"?gr(o).test(e.data)||(r=this._getOrReturnCtx(e,r),b(r,{code:m.invalid_string,validation:"time",message:o.message}),a.dirty()):o.kind==="duration"?or.test(e.data)||(r=this._getOrReturnCtx(e,r),b(r,{validation:"duration",code:m.invalid_string,message:o.message}),a.dirty()):o.kind==="ip"?fr(e.data,o.version)||(r=this._getOrReturnCtx(e,r),b(r,{validation:"ip",code:m.invalid_string,message:o.message}),a.dirty()):o.kind==="jwt"?br(e.data,o.alg)||(r=this._getOrReturnCtx(e,r),b(r,{validation:"jwt",code:m.invalid_string,message:o.message}),a.dirty()):o.kind==="cidr"?yr(e.data,o.version)||(r=this._getOrReturnCtx(e,r),b(r,{validation:"cidr",code:m.invalid_string,message:o.message}),a.dirty()):o.kind==="base64"?pr.test(e.data)||(r=this._getOrReturnCtx(e,r),b(r,{validation:"base64",code:m.invalid_string,message:o.message}),a.dirty()):o.kind==="base64url"?mr.test(e.data)||(r=this._getOrReturnCtx(e,r),b(r,{validation:"base64url",code:m.invalid_string,message:o.message}),a.dirty()):j.assertNever(o);return{status:a.value,value:e.data}}_regex(e,n,a){return this.refinement(r=>e.test(r),{validation:n,code:m.invalid_string,...S.errToObj(a)})}_addCheck(e){return new t({...this._def,checks:[...this._def.checks,e]})}email(e){return this._addCheck({kind:"email",...S.errToObj(e)})}url(e){return this._addCheck({kind:"url",...S.errToObj(e)})}emoji(e){return this._addCheck({kind:"emoji",...S.errToObj(e)})}uuid(e){return this._addCheck({kind:"uuid",...S.errToObj(e)})}nanoid(e){return this._addCheck({kind:"nanoid",...S.errToObj(e)})}cuid(e){return this._addCheck({kind:"cuid",...S.errToObj(e)})}cuid2(e){return this._addCheck({kind:"cuid2",...S.errToObj(e)})}ulid(e){return this._addCheck({kind:"ulid",...S.errToObj(e)})}base64(e){return this._addCheck({kind:"base64",...S.errToObj(e)})}base64url(e){return this._addCheck({kind:"base64url",...S.errToObj(e)})}jwt(e){return this._addCheck({kind:"jwt",...S.errToObj(e)})}ip(e){return this._addCheck({kind:"ip",...S.errToObj(e)})}cidr(e){return this._addCheck({kind:"cidr",...S.errToObj(e)})}datetime(e){return typeof e=="string"?this._addCheck({kind:"datetime",precision:null,offset:!1,local:!1,message:e}):this._addCheck({kind:"datetime",precision:typeof e?.precision>"u"?null:e?.precision,offset:e?.offset??!1,local:e?.local??!1,...S.errToObj(e?.message)})}date(e){return this._addCheck({kind:"date",message:e})}time(e){return typeof e=="string"?this._addCheck({kind:"time",precision:null,message:e}):this._addCheck({kind:"time",precision:typeof e?.precision>"u"?null:e?.precision,...S.errToObj(e?.message)})}duration(e){return this._addCheck({kind:"duration",...S.errToObj(e)})}regex(e,n){return this._addCheck({kind:"regex",regex:e,...S.errToObj(n)})}includes(e,n){return this._addCheck({kind:"includes",value:e,position:n?.position,...S.errToObj(n?.message)})}startsWith(e,n){return this._addCheck({kind:"startsWith",value:e,...S.errToObj(n)})}endsWith(e,n){return this._addCheck({kind:"endsWith",value:e,...S.errToObj(n)})}min(e,n){return this._addCheck({kind:"min",value:e,...S.errToObj(n)})}max(e,n){return this._addCheck({kind:"max",value:e,...S.errToObj(n)})}length(e,n){return this._addCheck({kind:"length",value:e,...S.errToObj(n)})}nonempty(e){return this.min(1,S.errToObj(e))}trim(){return new t({...this._def,checks:[...this._def.checks,{kind:"trim"}]})}toLowerCase(){return new t({...this._def,checks:[...this._def.checks,{kind:"toLowerCase"}]})}toUpperCase(){return new t({...this._def,checks:[...this._def.checks,{kind:"toUpperCase"}]})}get isDatetime(){return!!this._def.checks.find(e=>e.kind==="datetime")}get isDate(){return!!this._def.checks.find(e=>e.kind==="date")}get isTime(){return!!this._def.checks.find(e=>e.kind==="time")}get isDuration(){return!!this._def.checks.find(e=>e.kind==="duration")}get isEmail(){return!!this._def.checks.find(e=>e.kind==="email")}get isURL(){return!!this._def.checks.find(e=>e.kind==="url")}get isEmoji(){return!!this._def.checks.find(e=>e.kind==="emoji")}get isUUID(){return!!this._def.checks.find(e=>e.kind==="uuid")}get isNANOID(){return!!this._def.checks.find(e=>e.kind==="nanoid")}get isCUID(){return!!this._def.checks.find(e=>e.kind==="cuid")}get isCUID2(){return!!this._def.checks.find(e=>e.kind==="cuid2")}get isULID(){return!!this._def.checks.find(e=>e.kind==="ulid")}get isIP(){return!!this._def.checks.find(e=>e.kind==="ip")}get isCIDR(){return!!this._def.checks.find(e=>e.kind==="cidr")}get isBase64(){return!!this._def.checks.find(e=>e.kind==="base64")}get isBase64url(){return!!this._def.checks.find(e=>e.kind==="base64url")}get minLength(){let e=null;for(let n of this._def.checks)n.kind==="min"&&(e===null||n.value>e)&&(e=n.value);return e}get maxLength(){let e=null;for(let n of this._def.checks)n.kind==="max"&&(e===null||n.value<e)&&(e=n.value);return e}};Te.create=t=>new Te({checks:[],typeName:D.ZodString,coerce:t?.coerce??!1,...$(t)});function vr(t,e){let n=(t.toString().split(".")[1]||"").length,a=(e.toString().split(".")[1]||"").length,r=n>a?n:a,o=Number.parseInt(t.toFixed(r).replace(".","")),s=Number.parseInt(e.toFixed(r).replace(".",""));return o%s/10**r}var $e=class t extends L{constructor(){super(...arguments),this.min=this.gte,this.max=this.lte,this.step=this.multipleOf}_parse(e){if(this._def.coerce&&(e.data=Number(e.data)),this._getType(e)!==w.number){let o=this._getOrReturnCtx(e);return b(o,{code:m.invalid_type,expected:w.number,received:o.parsedType}),N}let a,r=new ee;for(let o of this._def.checks)o.kind==="int"?j.isInteger(e.data)||(a=this._getOrReturnCtx(e,a),b(a,{code:m.invalid_type,expected:"integer",received:"float",message:o.message}),r.dirty()):o.kind==="min"?(o.inclusive?e.data<o.value:e.data<=o.value)&&(a=this._getOrReturnCtx(e,a),b(a,{code:m.too_small,minimum:o.value,type:"number",inclusive:o.inclusive,exact:!1,message:o.message}),r.dirty()):o.kind==="max"?(o.inclusive?e.data>o.value:e.data>=o.value)&&(a=this._getOrReturnCtx(e,a),b(a,{code:m.too_big,maximum:o.value,type:"number",inclusive:o.inclusive,exact:!1,message:o.message}),r.dirty()):o.kind==="multipleOf"?vr(e.data,o.value)!==0&&(a=this._getOrReturnCtx(e,a),b(a,{code:m.not_multiple_of,multipleOf:o.value,message:o.message}),r.dirty()):o.kind==="finite"?Number.isFinite(e.data)||(a=this._getOrReturnCtx(e,a),b(a,{code:m.not_finite,message:o.message}),r.dirty()):j.assertNever(o);return{status:r.value,value:e.data}}gte(e,n){return this.setLimit("min",e,!0,S.toString(n))}gt(e,n){return this.setLimit("min",e,!1,S.toString(n))}lte(e,n){return this.setLimit("max",e,!0,S.toString(n))}lt(e,n){return this.setLimit("max",e,!1,S.toString(n))}setLimit(e,n,a,r){return new t({...this._def,checks:[...this._def.checks,{kind:e,value:n,inclusive:a,message:S.toString(r)}]})}_addCheck(e){return new t({...this._def,checks:[...this._def.checks,e]})}int(e){return this._addCheck({kind:"int",message:S.toString(e)})}positive(e){return this._addCheck({kind:"min",value:0,inclusive:!1,message:S.toString(e)})}negative(e){return this._addCheck({kind:"max",value:0,inclusive:!1,message:S.toString(e)})}nonpositive(e){return this._addCheck({kind:"max",value:0,inclusive:!0,message:S.toString(e)})}nonnegative(e){return this._addCheck({kind:"min",value:0,inclusive:!0,message:S.toString(e)})}multipleOf(e,n){return this._addCheck({kind:"multipleOf",value:e,message:S.toString(n)})}finite(e){return this._addCheck({kind:"finite",message:S.toString(e)})}safe(e){return this._addCheck({kind:"min",inclusive:!0,value:Number.MIN_SAFE_INTEGER,message:S.toString(e)})._addCheck({kind:"max",inclusive:!0,value:Number.MAX_SAFE_INTEGER,message:S.toString(e)})}get minValue(){let e=null;for(let n of this._def.checks)n.kind==="min"&&(e===null||n.value>e)&&(e=n.value);return e}get maxValue(){let e=null;for(let n of this._def.checks)n.kind==="max"&&(e===null||n.value<e)&&(e=n.value);return e}get isInt(){return!!this._def.checks.find(e=>e.kind==="int"||e.kind==="multipleOf"&&j.isInteger(e.value))}get isFinite(){let e=null,n=null;for(let a of this._def.checks){if(a.kind==="finite"||a.kind==="int"||a.kind==="multipleOf")return!0;a.kind==="min"?(n===null||a.value>n)&&(n=a.value):a.kind==="max"&&(e===null||a.value<e)&&(e=a.value)}return Number.isFinite(n)&&Number.isFinite(e)}};$e.create=t=>new $e({checks:[],typeName:D.ZodNumber,coerce:t?.coerce||!1,...$(t)});var Le=class t extends L{constructor(){super(...arguments),this.min=this.gte,this.max=this.lte}_parse(e){if(this._def.coerce)try{e.data=BigInt(e.data)}catch{return this._getInvalidInput(e)}if(this._getType(e)!==w.bigint)return this._getInvalidInput(e);let a,r=new ee;for(let o of this._def.checks)o.kind==="min"?(o.inclusive?e.data<o.value:e.data<=o.value)&&(a=this._getOrReturnCtx(e,a),b(a,{code:m.too_small,type:"bigint",minimum:o.value,inclusive:o.inclusive,message:o.message}),r.dirty()):o.kind==="max"?(o.inclusive?e.data>o.value:e.data>=o.value)&&(a=this._getOrReturnCtx(e,a),b(a,{code:m.too_big,type:"bigint",maximum:o.value,inclusive:o.inclusive,message:o.message}),r.dirty()):o.kind==="multipleOf"?e.data%o.value!==BigInt(0)&&(a=this._getOrReturnCtx(e,a),b(a,{code:m.not_multiple_of,multipleOf:o.value,message:o.message}),r.dirty()):j.assertNever(o);return{status:r.value,value:e.data}}_getInvalidInput(e){let n=this._getOrReturnCtx(e);return b(n,{code:m.invalid_type,expected:w.bigint,received:n.parsedType}),N}gte(e,n){return this.setLimit("min",e,!0,S.toString(n))}gt(e,n){return this.setLimit("min",e,!1,S.toString(n))}lte(e,n){return this.setLimit("max",e,!0,S.toString(n))}lt(e,n){return this.setLimit("max",e,!1,S.toString(n))}setLimit(e,n,a,r){return new t({...this._def,checks:[...this._def.checks,{kind:e,value:n,inclusive:a,message:S.toString(r)}]})}_addCheck(e){return new t({...this._def,checks:[...this._def.checks,e]})}positive(e){return this._addCheck({kind:"min",value:BigInt(0),inclusive:!1,message:S.toString(e)})}negative(e){return this._addCheck({kind:"max",value:BigInt(0),inclusive:!1,message:S.toString(e)})}nonpositive(e){return this._addCheck({kind:"max",value:BigInt(0),inclusive:!0,message:S.toString(e)})}nonnegative(e){return this._addCheck({kind:"min",value:BigInt(0),inclusive:!0,message:S.toString(e)})}multipleOf(e,n){return this._addCheck({kind:"multipleOf",value:e,message:S.toString(n)})}get minValue(){let e=null;for(let n of this._def.checks)n.kind==="min"&&(e===null||n.value>e)&&(e=n.value);return e}get maxValue(){let e=null;for(let n of this._def.checks)n.kind==="max"&&(e===null||n.value<e)&&(e=n.value);return e}};Le.create=t=>new Le({checks:[],typeName:D.ZodBigInt,coerce:t?.coerce??!1,...$(t)});var Pe=class extends L{_parse(e){if(this._def.coerce&&(e.data=!!e.data),this._getType(e)!==w.boolean){let a=this._getOrReturnCtx(e);return b(a,{code:m.invalid_type,expected:w.boolean,received:a.parsedType}),N}return te(e.data)}};Pe.create=t=>new Pe({typeName:D.ZodBoolean,coerce:t?.coerce||!1,...$(t)});var Me=class t extends L{_parse(e){if(this._def.coerce&&(e.data=new Date(e.data)),this._getType(e)!==w.date){let o=this._getOrReturnCtx(e);return b(o,{code:m.invalid_type,expected:w.date,received:o.parsedType}),N}if(Number.isNaN(e.data.getTime())){let o=this._getOrReturnCtx(e);return b(o,{code:m.invalid_date}),N}let a=new ee,r;for(let o of this._def.checks)o.kind==="min"?e.data.getTime()<o.value&&(r=this._getOrReturnCtx(e,r),b(r,{code:m.too_small,message:o.message,inclusive:!0,exact:!1,minimum:o.value,type:"date"}),a.dirty()):o.kind==="max"?e.data.getTime()>o.value&&(r=this._getOrReturnCtx(e,r),b(r,{code:m.too_big,message:o.message,inclusive:!0,exact:!1,maximum:o.value,type:"date"}),a.dirty()):j.assertNever(o);return{status:a.value,value:new Date(e.data.getTime())}}_addCheck(e){return new t({...this._def,checks:[...this._def.checks,e]})}min(e,n){return this._addCheck({kind:"min",value:e.getTime(),message:S.toString(n)})}max(e,n){return this._addCheck({kind:"max",value:e.getTime(),message:S.toString(n)})}get minDate(){let e=null;for(let n of this._def.checks)n.kind==="min"&&(e===null||n.value>e)&&(e=n.value);return e!=null?new Date(e):null}get maxDate(){let e=null;for(let n of this._def.checks)n.kind==="max"&&(e===null||n.value<e)&&(e=n.value);return e!=null?new Date(e):null}};Me.create=t=>new Me({checks:[],coerce:t?.coerce||!1,typeName:D.ZodDate,...$(t)});var tt=class extends L{_parse(e){if(this._getType(e)!==w.symbol){let a=this._getOrReturnCtx(e);return b(a,{code:m.invalid_type,expected:w.symbol,received:a.parsedType}),N}return te(e.data)}};tt.create=t=>new tt({typeName:D.ZodSymbol,...$(t)});var je=class extends L{_parse(e){if(this._getType(e)!==w.undefined){let a=this._getOrReturnCtx(e);return b(a,{code:m.invalid_type,expected:w.undefined,received:a.parsedType}),N}return te(e.data)}};je.create=t=>new je({typeName:D.ZodUndefined,...$(t)});var Fe=class extends L{_parse(e){if(this._getType(e)!==w.null){let a=this._getOrReturnCtx(e);return b(a,{code:m.invalid_type,expected:w.null,received:a.parsedType}),N}return te(e.data)}};Fe.create=t=>new Fe({typeName:D.ZodNull,...$(t)});var Ce=class extends L{constructor(){super(...arguments),this._any=!0}_parse(e){return te(e.data)}};Ce.create=t=>new Ce({typeName:D.ZodAny,...$(t)});var ye=class extends L{constructor(){super(...arguments),this._unknown=!0}_parse(e){return te(e.data)}};ye.create=t=>new ye({typeName:D.ZodUnknown,...$(t)});var de=class extends L{_parse(e){let n=this._getOrReturnCtx(e);return b(n,{code:m.invalid_type,expected:w.never,received:n.parsedType}),N}};de.create=t=>new de({typeName:D.ZodNever,...$(t)});var nt=class extends L{_parse(e){if(this._getType(e)!==w.undefined){let a=this._getOrReturnCtx(e);return b(a,{code:m.invalid_type,expected:w.void,received:a.parsedType}),N}return te(e.data)}};nt.create=t=>new nt({typeName:D.ZodVoid,...$(t)});var ve=class t extends L{_parse(e){let{ctx:n,status:a}=this._processInputParams(e),r=this._def;if(n.parsedType!==w.array)return b(n,{code:m.invalid_type,expected:w.array,received:n.parsedType}),N;if(r.exactLength!==null){let s=n.data.length>r.exactLength.value,i=n.data.length<r.exactLength.value;(s||i)&&(b(n,{code:s?m.too_big:m.too_small,minimum:i?r.exactLength.value:void 0,maximum:s?r.exactLength.value:void 0,type:"array",inclusive:!0,exact:!0,message:r.exactLength.message}),a.dirty())}if(r.minLength!==null&&n.data.length<r.minLength.value&&(b(n,{code:m.too_small,minimum:r.minLength.value,type:"array",inclusive:!0,exact:!1,message:r.minLength.message}),a.dirty()),r.maxLength!==null&&n.data.length>r.maxLength.value&&(b(n,{code:m.too_big,maximum:r.maxLength.value,type:"array",inclusive:!0,exact:!1,message:r.maxLength.message}),a.dirty()),n.common.async)return Promise.all([...n.data].map((s,i)=>r.type._parseAsync(new ie(n,s,n.path,i)))).then(s=>ee.mergeArray(a,s));let o=[...n.data].map((s,i)=>r.type._parseSync(new ie(n,s,n.path,i)));return ee.mergeArray(a,o)}get element(){return this._def.type}min(e,n){return new t({...this._def,minLength:{value:e,message:S.toString(n)}})}max(e,n){return new t({...this._def,maxLength:{value:e,message:S.toString(n)}})}length(e,n){return new t({...this._def,exactLength:{value:e,message:S.toString(n)}})}nonempty(e){return this.min(1,e)}};ve.create=(t,e)=>new ve({type:t,minLength:null,maxLength:null,exactLength:null,typeName:D.ZodArray,...$(e)});function et(t){if(t instanceof re){let e={};for(let n in t.shape){let a=t.shape[n];e[n]=se.create(et(a))}return new re({...t._def,shape:()=>e})}else return t instanceof ve?new ve({...t._def,type:et(t.element)}):t instanceof se?se.create(et(t.unwrap())):t instanceof me?me.create(et(t.unwrap())):t instanceof pe?pe.create(t.items.map(e=>et(e))):t}var re=class t extends L{constructor(){super(...arguments),this._cached=null,this.nonstrict=this.passthrough,this.augment=this.extend}_getCached(){if(this._cached!==null)return this._cached;let e=this._def.shape(),n=j.objectKeys(e);return this._cached={shape:e,keys:n},this._cached}_parse(e){if(this._getType(e)!==w.object){let d=this._getOrReturnCtx(e);return b(d,{code:m.invalid_type,expected:w.object,received:d.parsedType}),N}let{status:a,ctx:r}=this._processInputParams(e),{shape:o,keys:s}=this._getCached(),i=[];if(!(this._def.catchall instanceof de&&this._def.unknownKeys==="strip"))for(let d in r.data)s.includes(d)||i.push(d);let c=[];for(let d of s){let l=o[d],h=r.data[d];c.push({key:{status:"valid",value:d},value:l._parse(new ie(r,h,r.path,d)),alwaysSet:d in r.data})}if(this._def.catchall instanceof de){let d=this._def.unknownKeys;if(d==="passthrough")for(let l of i)c.push({key:{status:"valid",value:l},value:{status:"valid",value:r.data[l]}});else if(d==="strict")i.length>0&&(b(r,{code:m.unrecognized_keys,keys:i}),a.dirty());else if(d!=="strip")throw new Error("Internal ZodObject error: invalid unknownKeys value.")}else{let d=this._def.catchall;for(let l of i){let h=r.data[l];c.push({key:{status:"valid",value:l},value:d._parse(new ie(r,h,r.path,l)),alwaysSet:l in r.data})}}return r.common.async?Promise.resolve().then(async()=>{let d=[];for(let l of c){let h=await l.key,g=await l.value;d.push({key:h,value:g,alwaysSet:l.alwaysSet})}return d}).then(d=>ee.mergeObjectSync(a,d)):ee.mergeObjectSync(a,c)}get shape(){return this._def.shape()}strict(e){return S.errToObj,new t({...this._def,unknownKeys:"strict",...e!==void 0?{errorMap:(n,a)=>{let r=this._def.errorMap?.(n,a).message??a.defaultError;return n.code==="unrecognized_keys"?{message:S.errToObj(e).message??r}:{message:r}}}:{}})}strip(){return new t({...this._def,unknownKeys:"strip"})}passthrough(){return new t({...this._def,unknownKeys:"passthrough"})}extend(e){return new t({...this._def,shape:()=>({...this._def.shape(),...e})})}merge(e){return new t({unknownKeys:e._def.unknownKeys,catchall:e._def.catchall,shape:()=>({...this._def.shape(),...e._def.shape()}),typeName:D.ZodObject})}setKey(e,n){return this.augment({[e]:n})}catchall(e){return new t({...this._def,catchall:e})}pick(e){let n={};for(let a of j.objectKeys(e))e[a]&&this.shape[a]&&(n[a]=this.shape[a]);return new t({...this._def,shape:()=>n})}omit(e){let n={};for(let a of j.objectKeys(this.shape))e[a]||(n[a]=this.shape[a]);return new t({...this._def,shape:()=>n})}deepPartial(){return et(this)}partial(e){let n={};for(let a of j.objectKeys(this.shape)){let r=this.shape[a];e&&!e[a]?n[a]=r:n[a]=r.optional()}return new t({...this._def,shape:()=>n})}required(e){let n={};for(let a of j.objectKeys(this.shape))if(e&&!e[a])n[a]=this.shape[a];else{let o=this.shape[a];for(;o instanceof se;)o=o._def.innerType;n[a]=o}return new t({...this._def,shape:()=>n})}keyof(){return On(j.objectKeys(this.shape))}};re.create=(t,e)=>new re({shape:()=>t,unknownKeys:"strip",catchall:de.create(),typeName:D.ZodObject,...$(e)});re.strictCreate=(t,e)=>new re({shape:()=>t,unknownKeys:"strict",catchall:de.create(),typeName:D.ZodObject,...$(e)});re.lazycreate=(t,e)=>new re({shape:t,unknownKeys:"strip",catchall:de.create(),typeName:D.ZodObject,...$(e)});var He=class extends L{_parse(e){let{ctx:n}=this._processInputParams(e),a=this._def.options;function r(o){for(let i of o)if(i.result.status==="valid")return i.result;for(let i of o)if(i.result.status==="dirty")return n.common.issues.push(...i.ctx.common.issues),i.result;let s=o.map(i=>new ae(i.ctx.common.issues));return b(n,{code:m.invalid_union,unionErrors:s}),N}if(n.common.async)return Promise.all(a.map(async o=>{let s={...n,common:{...n.common,issues:[]},parent:null};return{result:await o._parseAsync({data:n.data,path:n.path,parent:s}),ctx:s}})).then(r);{let o,s=[];for(let c of a){let d={...n,common:{...n.common,issues:[]},parent:null},l=c._parseSync({data:n.data,path:n.path,parent:d});if(l.status==="valid")return l;l.status==="dirty"&&!o&&(o={result:l,ctx:d}),d.common.issues.length&&s.push(d.common.issues)}if(o)return n.common.issues.push(...o.ctx.common.issues),o.result;let i=s.map(c=>new ae(c));return b(n,{code:m.invalid_union,unionErrors:i}),N}}get options(){return this._def.options}};He.create=(t,e)=>new He({options:t,typeName:D.ZodUnion,...$(e)});var be=t=>t instanceof Ue?be(t.schema):t instanceof ce?be(t.innerType()):t instanceof Be?[t.value]:t instanceof qe?t.options:t instanceof Ge?j.objectValues(t.enum):t instanceof We?be(t._def.innerType):t instanceof je?[void 0]:t instanceof Fe?[null]:t instanceof se?[void 0,...be(t.unwrap())]:t instanceof me?[null,...be(t.unwrap())]:t instanceof yt||t instanceof Ke?be(t.unwrap()):t instanceof Ve?be(t._def.innerType):[],It=class t extends L{_parse(e){let{ctx:n}=this._processInputParams(e);if(n.parsedType!==w.object)return b(n,{code:m.invalid_type,expected:w.object,received:n.parsedType}),N;let a=this.discriminator,r=n.data[a],o=this.optionsMap.get(r);return o?n.common.async?o._parseAsync({data:n.data,path:n.path,parent:n}):o._parseSync({data:n.data,path:n.path,parent:n}):(b(n,{code:m.invalid_union_discriminator,options:Array.from(this.optionsMap.keys()),path:[a]}),N)}get discriminator(){return this._def.discriminator}get options(){return this._def.options}get optionsMap(){return this._def.optionsMap}static create(e,n,a){let r=new Map;for(let o of n){let s=be(o.shape[e]);if(!s.length)throw new Error(`A discriminator value for key \`${e}\` could not be extracted from all schema options`);for(let i of s){if(r.has(i))throw new Error(`Discriminator property ${String(e)} has duplicate value ${String(i)}`);r.set(i,o)}}return new t({typeName:D.ZodDiscriminatedUnion,discriminator:e,options:n,optionsMap:r,...$(a)})}};function an(t,e){let n=ue(t),a=ue(e);if(t===e)return{valid:!0,data:t};if(n===w.object&&a===w.object){let r=j.objectKeys(e),o=j.objectKeys(t).filter(i=>r.indexOf(i)!==-1),s={...t,...e};for(let i of o){let c=an(t[i],e[i]);if(!c.valid)return{valid:!1};s[i]=c.data}return{valid:!0,data:s}}else if(n===w.array&&a===w.array){if(t.length!==e.length)return{valid:!1};let r=[];for(let o=0;o<t.length;o++){let s=t[o],i=e[o],c=an(s,i);if(!c.valid)return{valid:!1};r.push(c.data)}return{valid:!0,data:r}}else return n===w.date&&a===w.date&&+t==+e?{valid:!0,data:t}:{valid:!1}}var ze=class extends L{_parse(e){let{status:n,ctx:a}=this._processInputParams(e),r=(o,s)=>{if(Dt(o)||Dt(s))return N;let i=an(o.value,s.value);return i.valid?((At(o)||At(s))&&n.dirty(),{status:n.value,value:i.data}):(b(a,{code:m.invalid_intersection_types}),N)};return a.common.async?Promise.all([this._def.left._parseAsync({data:a.data,path:a.path,parent:a}),this._def.right._parseAsync({data:a.data,path:a.path,parent:a})]).then(([o,s])=>r(o,s)):r(this._def.left._parseSync({data:a.data,path:a.path,parent:a}),this._def.right._parseSync({data:a.data,path:a.path,parent:a}))}};ze.create=(t,e,n)=>new ze({left:t,right:e,typeName:D.ZodIntersection,...$(n)});var pe=class t extends L{_parse(e){let{status:n,ctx:a}=this._processInputParams(e);if(a.parsedType!==w.array)return b(a,{code:m.invalid_type,expected:w.array,received:a.parsedType}),N;if(a.data.length<this._def.items.length)return b(a,{code:m.too_small,minimum:this._def.items.length,inclusive:!0,exact:!1,type:"array"}),N;!this._def.rest&&a.data.length>this._def.items.length&&(b(a,{code:m.too_big,maximum:this._def.items.length,inclusive:!0,exact:!1,type:"array"}),n.dirty());let o=[...a.data].map((s,i)=>{let c=this._def.items[i]||this._def.rest;return c?c._parse(new ie(a,s,a.path,i)):null}).filter(s=>!!s);return a.common.async?Promise.all(o).then(s=>ee.mergeArray(n,s)):ee.mergeArray(n,o)}get items(){return this._def.items}rest(e){return new t({...this._def,rest:e})}};pe.create=(t,e)=>{if(!Array.isArray(t))throw new Error("You must pass an array of schemas to z.tuple([ ... ])");return new pe({items:t,typeName:D.ZodTuple,rest:null,...$(e)})};var Ot=class t extends L{get keySchema(){return this._def.keyType}get valueSchema(){return this._def.valueType}_parse(e){let{status:n,ctx:a}=this._processInputParams(e);if(a.parsedType!==w.object)return b(a,{code:m.invalid_type,expected:w.object,received:a.parsedType}),N;let r=[],o=this._def.keyType,s=this._def.valueType;for(let i in a.data)r.push({key:o._parse(new ie(a,i,a.path,i)),value:s._parse(new ie(a,a.data[i],a.path,i)),alwaysSet:i in a.data});return a.common.async?ee.mergeObjectAsync(n,r):ee.mergeObjectSync(n,r)}get element(){return this._def.valueType}static create(e,n,a){return n instanceof L?new t({keyType:e,valueType:n,typeName:D.ZodRecord,...$(a)}):new t({keyType:Te.create(),valueType:e,typeName:D.ZodRecord,...$(n)})}},at=class extends L{get keySchema(){return this._def.keyType}get valueSchema(){return this._def.valueType}_parse(e){let{status:n,ctx:a}=this._processInputParams(e);if(a.parsedType!==w.map)return b(a,{code:m.invalid_type,expected:w.map,received:a.parsedType}),N;let r=this._def.keyType,o=this._def.valueType,s=[...a.data.entries()].map(([i,c],d)=>({key:r._parse(new ie(a,i,a.path,[d,"key"])),value:o._parse(new ie(a,c,a.path,[d,"value"]))}));if(a.common.async){let i=new Map;return Promise.resolve().then(async()=>{for(let c of s){let d=await c.key,l=await c.value;if(d.status==="aborted"||l.status==="aborted")return N;(d.status==="dirty"||l.status==="dirty")&&n.dirty(),i.set(d.value,l.value)}return{status:n.value,value:i}})}else{let i=new Map;for(let c of s){let d=c.key,l=c.value;if(d.status==="aborted"||l.status==="aborted")return N;(d.status==="dirty"||l.status==="dirty")&&n.dirty(),i.set(d.value,l.value)}return{status:n.value,value:i}}}};at.create=(t,e,n)=>new at({valueType:e,keyType:t,typeName:D.ZodMap,...$(n)});var rt=class t extends L{_parse(e){let{status:n,ctx:a}=this._processInputParams(e);if(a.parsedType!==w.set)return b(a,{code:m.invalid_type,expected:w.set,received:a.parsedType}),N;let r=this._def;r.minSize!==null&&a.data.size<r.minSize.value&&(b(a,{code:m.too_small,minimum:r.minSize.value,type:"set",inclusive:!0,exact:!1,message:r.minSize.message}),n.dirty()),r.maxSize!==null&&a.data.size>r.maxSize.value&&(b(a,{code:m.too_big,maximum:r.maxSize.value,type:"set",inclusive:!0,exact:!1,message:r.maxSize.message}),n.dirty());let o=this._def.valueType;function s(c){let d=new Set;for(let l of c){if(l.status==="aborted")return N;l.status==="dirty"&&n.dirty(),d.add(l.value)}return{status:n.value,value:d}}let i=[...a.data.values()].map((c,d)=>o._parse(new ie(a,c,a.path,d)));return a.common.async?Promise.all(i).then(c=>s(c)):s(i)}min(e,n){return new t({...this._def,minSize:{value:e,message:S.toString(n)}})}max(e,n){return new t({...this._def,maxSize:{value:e,message:S.toString(n)}})}size(e,n){return this.min(e,n).max(e,n)}nonempty(e){return this.min(1,e)}};rt.create=(t,e)=>new rt({valueType:t,minSize:null,maxSize:null,typeName:D.ZodSet,...$(e)});var $t=class t extends L{constructor(){super(...arguments),this.validate=this.implement}_parse(e){let{ctx:n}=this._processInputParams(e);if(n.parsedType!==w.function)return b(n,{code:m.invalid_type,expected:w.function,received:n.parsedType}),N;function a(i,c){return bt({data:i,path:n.path,errorMaps:[n.common.contextualErrorMap,n.schemaErrorMap,Qe(),fe].filter(d=>!!d),issueData:{code:m.invalid_arguments,argumentsError:c}})}function r(i,c){return bt({data:i,path:n.path,errorMaps:[n.common.contextualErrorMap,n.schemaErrorMap,Qe(),fe].filter(d=>!!d),issueData:{code:m.invalid_return_type,returnTypeError:c}})}let o={errorMap:n.common.contextualErrorMap},s=n.data;if(this._def.returns instanceof Ee){let i=this;return te(async function(...c){let d=new ae([]),l=await i._def.args.parseAsync(c,o).catch(C=>{throw d.addIssue(a(c,C)),d}),h=await Reflect.apply(s,this,l);return await i._def.returns._def.type.parseAsync(h,o).catch(C=>{throw d.addIssue(r(h,C)),d})})}else{let i=this;return te(function(...c){let d=i._def.args.safeParse(c,o);if(!d.success)throw new ae([a(c,d.error)]);let l=Reflect.apply(s,this,d.data),h=i._def.returns.safeParse(l,o);if(!h.success)throw new ae([r(l,h.error)]);return h.data})}}parameters(){return this._def.args}returnType(){return this._def.returns}args(...e){return new t({...this._def,args:pe.create(e).rest(ye.create())})}returns(e){return new t({...this._def,returns:e})}implement(e){return this.parse(e)}strictImplement(e){return this.parse(e)}static create(e,n,a){return new t({args:e||pe.create([]).rest(ye.create()),returns:n||ye.create(),typeName:D.ZodFunction,...$(a)})}},Ue=class extends L{get schema(){return this._def.getter()}_parse(e){let{ctx:n}=this._processInputParams(e);return this._def.getter()._parse({data:n.data,path:n.path,parent:n})}};Ue.create=(t,e)=>new Ue({getter:t,typeName:D.ZodLazy,...$(e)});var Be=class extends L{_parse(e){if(e.data!==this._def.value){let n=this._getOrReturnCtx(e);return b(n,{received:n.data,code:m.invalid_literal,expected:this._def.value}),N}return{status:"valid",value:e.data}}get value(){return this._def.value}};Be.create=(t,e)=>new Be({value:t,typeName:D.ZodLiteral,...$(e)});function On(t,e){return new qe({values:t,typeName:D.ZodEnum,...$(e)})}var qe=class t extends L{_parse(e){if(typeof e.data!="string"){let n=this._getOrReturnCtx(e),a=this._def.values;return b(n,{expected:j.joinValues(a),received:n.parsedType,code:m.invalid_type}),N}if(this._cache||(this._cache=new Set(this._def.values)),!this._cache.has(e.data)){let n=this._getOrReturnCtx(e),a=this._def.values;return b(n,{received:n.data,code:m.invalid_enum_value,options:a}),N}return te(e.data)}get options(){return this._def.values}get enum(){let e={};for(let n of this._def.values)e[n]=n;return e}get Values(){let e={};for(let n of this._def.values)e[n]=n;return e}get Enum(){let e={};for(let n of this._def.values)e[n]=n;return e}extract(e,n=this._def){return t.create(e,{...this._def,...n})}exclude(e,n=this._def){return t.create(this.options.filter(a=>!e.includes(a)),{...this._def,...n})}};qe.create=On;var Ge=class extends L{_parse(e){let n=j.getValidEnumValues(this._def.values),a=this._getOrReturnCtx(e);if(a.parsedType!==w.string&&a.parsedType!==w.number){let r=j.objectValues(n);return b(a,{expected:j.joinValues(r),received:a.parsedType,code:m.invalid_type}),N}if(this._cache||(this._cache=new Set(j.getValidEnumValues(this._def.values))),!this._cache.has(e.data)){let r=j.objectValues(n);return b(a,{received:a.data,code:m.invalid_enum_value,options:r}),N}return te(e.data)}get enum(){return this._def.values}};Ge.create=(t,e)=>new Ge({values:t,typeName:D.ZodNativeEnum,...$(e)});var Ee=class extends L{unwrap(){return this._def.type}_parse(e){let{ctx:n}=this._processInputParams(e);if(n.parsedType!==w.promise&&n.common.async===!1)return b(n,{code:m.invalid_type,expected:w.promise,received:n.parsedType}),N;let a=n.parsedType===w.promise?n.data:Promise.resolve(n.data);return te(a.then(r=>this._def.type.parseAsync(r,{path:n.path,errorMap:n.common.contextualErrorMap})))}};Ee.create=(t,e)=>new Ee({type:t,typeName:D.ZodPromise,...$(e)});var ce=class extends L{innerType(){return this._def.schema}sourceType(){return this._def.schema._def.typeName===D.ZodEffects?this._def.schema.sourceType():this._def.schema}_parse(e){let{status:n,ctx:a}=this._processInputParams(e),r=this._def.effect||null,o={addIssue:s=>{b(a,s),s.fatal?n.abort():n.dirty()},get path(){return a.path}};if(o.addIssue=o.addIssue.bind(o),r.type==="preprocess"){let s=r.transform(a.data,o);if(a.common.async)return Promise.resolve(s).then(async i=>{if(n.value==="aborted")return N;let c=await this._def.schema._parseAsync({data:i,path:a.path,parent:a});return c.status==="aborted"?N:c.status==="dirty"?Oe(c.value):n.value==="dirty"?Oe(c.value):c});{if(n.value==="aborted")return N;let i=this._def.schema._parseSync({data:s,path:a.path,parent:a});return i.status==="aborted"?N:i.status==="dirty"?Oe(i.value):n.value==="dirty"?Oe(i.value):i}}if(r.type==="refinement"){let s=i=>{let c=r.refinement(i,o);if(a.common.async)return Promise.resolve(c);if(c instanceof Promise)throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");return i};if(a.common.async===!1){let i=this._def.schema._parseSync({data:a.data,path:a.path,parent:a});return i.status==="aborted"?N:(i.status==="dirty"&&n.dirty(),s(i.value),{status:n.value,value:i.value})}else return this._def.schema._parseAsync({data:a.data,path:a.path,parent:a}).then(i=>i.status==="aborted"?N:(i.status==="dirty"&&n.dirty(),s(i.value).then(()=>({status:n.value,value:i.value}))))}if(r.type==="transform")if(a.common.async===!1){let s=this._def.schema._parseSync({data:a.data,path:a.path,parent:a});if(!Se(s))return N;let i=r.transform(s.value,o);if(i instanceof Promise)throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");return{status:n.value,value:i}}else return this._def.schema._parseAsync({data:a.data,path:a.path,parent:a}).then(s=>Se(s)?Promise.resolve(r.transform(s.value,o)).then(i=>({status:n.value,value:i})):N);j.assertNever(r)}};ce.create=(t,e,n)=>new ce({schema:t,typeName:D.ZodEffects,effect:e,...$(n)});ce.createWithPreprocess=(t,e,n)=>new ce({schema:e,effect:{type:"preprocess",transform:t},typeName:D.ZodEffects,...$(n)});var se=class extends L{_parse(e){return this._getType(e)===w.undefined?te(void 0):this._def.innerType._parse(e)}unwrap(){return this._def.innerType}};se.create=(t,e)=>new se({innerType:t,typeName:D.ZodOptional,...$(e)});var me=class extends L{_parse(e){return this._getType(e)===w.null?te(null):this._def.innerType._parse(e)}unwrap(){return this._def.innerType}};me.create=(t,e)=>new me({innerType:t,typeName:D.ZodNullable,...$(e)});var We=class extends L{_parse(e){let{ctx:n}=this._processInputParams(e),a=n.data;return n.parsedType===w.undefined&&(a=this._def.defaultValue()),this._def.innerType._parse({data:a,path:n.path,parent:n})}removeDefault(){return this._def.innerType}};We.create=(t,e)=>new We({innerType:t,typeName:D.ZodDefault,defaultValue:typeof e.default=="function"?e.default:()=>e.default,...$(e)});var Ve=class extends L{_parse(e){let{ctx:n}=this._processInputParams(e),a={...n,common:{...n.common,issues:[]}},r=this._def.innerType._parse({data:a.data,path:a.path,parent:{...a}});return Ye(r)?r.then(o=>({status:"valid",value:o.status==="valid"?o.value:this._def.catchValue({get error(){return new ae(a.common.issues)},input:a.data})})):{status:"valid",value:r.status==="valid"?r.value:this._def.catchValue({get error(){return new ae(a.common.issues)},input:a.data})}}removeCatch(){return this._def.innerType}};Ve.create=(t,e)=>new Ve({innerType:t,typeName:D.ZodCatch,catchValue:typeof e.catch=="function"?e.catch:()=>e.catch,...$(e)});var ot=class extends L{_parse(e){if(this._getType(e)!==w.nan){let a=this._getOrReturnCtx(e);return b(a,{code:m.invalid_type,expected:w.nan,received:a.parsedType}),N}return{status:"valid",value:e.data}}};ot.create=t=>new ot({typeName:D.ZodNaN,...$(t)});var wr=Symbol("zod_brand"),yt=class extends L{_parse(e){let{ctx:n}=this._processInputParams(e),a=n.data;return this._def.type._parse({data:a,path:n.path,parent:n})}unwrap(){return this._def.type}},vt=class t extends L{_parse(e){let{status:n,ctx:a}=this._processInputParams(e);if(a.common.async)return(async()=>{let o=await this._def.in._parseAsync({data:a.data,path:a.path,parent:a});return o.status==="aborted"?N:o.status==="dirty"?(n.dirty(),Oe(o.value)):this._def.out._parseAsync({data:o.value,path:a.path,parent:a})})();{let r=this._def.in._parseSync({data:a.data,path:a.path,parent:a});return r.status==="aborted"?N:r.status==="dirty"?(n.dirty(),{status:"dirty",value:r.value}):this._def.out._parseSync({data:r.value,path:a.path,parent:a})}}static create(e,n){return new t({in:e,out:n,typeName:D.ZodPipeline})}},Ke=class extends L{_parse(e){let n=this._def.innerType._parse(e),a=r=>(Se(r)&&(r.value=Object.freeze(r.value)),r);return Ye(n)?n.then(r=>a(r)):a(n)}unwrap(){return this._def.innerType}};Ke.create=(t,e)=>new Ke({innerType:t,typeName:D.ZodReadonly,...$(e)});function Nn(t,e){let n=typeof t=="function"?t(e):typeof t=="string"?{message:t}:t;return typeof n=="string"?{message:n}:n}function $n(t,e={},n){return t?Ce.create().superRefine((a,r)=>{let o=t(a);if(o instanceof Promise)return o.then(s=>{if(!s){let i=Nn(e,a),c=i.fatal??n??!0;r.addIssue({code:"custom",...i,fatal:c})}});if(!o){let s=Nn(e,a),i=s.fatal??n??!0;r.addIssue({code:"custom",...s,fatal:i})}}):Ce.create()}var xr={object:re.lazycreate},D;(function(t){t.ZodString="ZodString",t.ZodNumber="ZodNumber",t.ZodNaN="ZodNaN",t.ZodBigInt="ZodBigInt",t.ZodBoolean="ZodBoolean",t.ZodDate="ZodDate",t.ZodSymbol="ZodSymbol",t.ZodUndefined="ZodUndefined",t.ZodNull="ZodNull",t.ZodAny="ZodAny",t.ZodUnknown="ZodUnknown",t.ZodNever="ZodNever",t.ZodVoid="ZodVoid",t.ZodArray="ZodArray",t.ZodObject="ZodObject",t.ZodUnion="ZodUnion",t.ZodDiscriminatedUnion="ZodDiscriminatedUnion",t.ZodIntersection="ZodIntersection",t.ZodTuple="ZodTuple",t.ZodRecord="ZodRecord",t.ZodMap="ZodMap",t.ZodSet="ZodSet",t.ZodFunction="ZodFunction",t.ZodLazy="ZodLazy",t.ZodLiteral="ZodLiteral",t.ZodEnum="ZodEnum",t.ZodEffects="ZodEffects",t.ZodNativeEnum="ZodNativeEnum",t.ZodOptional="ZodOptional",t.ZodNullable="ZodNullable",t.ZodDefault="ZodDefault",t.ZodCatch="ZodCatch",t.ZodPromise="ZodPromise",t.ZodBranded="ZodBranded",t.ZodPipeline="ZodPipeline",t.ZodReadonly="ZodReadonly"})(D||(D={}));var kr=(t,e={message:`Input not instance of ${t.name}`})=>$n(n=>n instanceof t,e),Ln=Te.create,Pn=$e.create,Sr=ot.create,Tr=Le.create,Mn=Pe.create,Cr=Me.create,Er=tt.create,_r=je.create,Rr=Fe.create,Nr=Ce.create,Dr=ye.create,Ar=de.create,Ir=nt.create,Or=ve.create,$r=re.create,Lr=re.strictCreate,Pr=He.create,Mr=It.create,jr=ze.create,Fr=pe.create,Hr=Ot.create,zr=at.create,Ur=rt.create,Br=$t.create,qr=Ue.create,Gr=Be.create,Wr=qe.create,Vr=Ge.create,Kr=Ee.create,Zr=ce.create,Jr=se.create,Xr=me.create,Qr=ce.createWithPreprocess,Yr=vt.create,eo=()=>Ln().optional(),to=()=>Pn().optional(),no=()=>Mn().optional(),ao={string:(t=>Te.create({...t,coerce:!0})),number:(t=>$e.create({...t,coerce:!0})),boolean:(t=>Pe.create({...t,coerce:!0})),bigint:(t=>Le.create({...t,coerce:!0})),date:(t=>Me.create({...t,coerce:!0}))};var ro=N;var on="ids_session",wt=1e5,zn=10080*60,Ze=u.string().min(8,"M\u1EADt kh\u1EA9u c\u1EA7n \xEDt nh\u1EA5t 8 k\xFD t\u1EF1.").max(128);function rn(t){return Array.from(t,e=>e.toString(16).padStart(2,"0")).join("")}function jn(t){if(!/^[0-9a-f]+$/i.test(t)||t.length%2!==0)return new Uint8Array(0);let e=new Uint8Array(t.length/2);for(let n=0;n<e.length;n++)e[n]=parseInt(t.slice(n*2,n*2+2),16);return e}function Fn(t){let e="";for(let n of t)e+=String.fromCharCode(n);return btoa(e).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function Hn(t){if(!/^[A-Za-z0-9_-]+$/.test(t))return null;try{let e=t.replace(/-/g,"+").replace(/_/g,"/")+"=".repeat((4-t.length%4)%4),n=atob(e),a=new Uint8Array(n.length);for(let r=0;r<n.length;r++)a[r]=n.charCodeAt(r);return a}catch{return null}}function sn(t,e){if(t.length!==e.length||t.length===0)return!1;let n=0;for(let a=0;a<t.length;a++)n|=t[a]^e[a];return n===0}function cn(t,e){let n=new TextEncoder,a=n.encode(t),r=n.encode(e);if(a.length!==r.length){let o=a.length^r.length;for(let s=0;s<a.length;s++)o|=a[s]^(r[s%Math.max(1,r.length)]||0);return o===-1}return sn(a,r)}async function Un(t,e,n=wt){let a=await crypto.subtle.importKey("raw",new TextEncoder().encode(t),{name:"PBKDF2"},!1,["deriveBits"]),r=await crypto.subtle.deriveBits({name:"PBKDF2",hash:"SHA-256",salt:e,iterations:n},a,256);return new Uint8Array(r)}async function Je(t){let e=crypto.getRandomValues(new Uint8Array(16)),n=await Un(t,e,wt);return{hash:rn(n),salt:rn(e),iterations:wt}}async function dn(t,e,n,a=wt){if(!e||!n)return!1;let r=jn(n),o=jn(e);if(!r.length||!o.length)return!1;let s=Number.isInteger(a)&&a>=1e4&&a<=6e5?a:wt,i=await Un(t,r,s);return sn(i,o)}async function Bn(t,e){let n=await crypto.subtle.importKey("raw",new TextEncoder().encode(t),{name:"HMAC",hash:"SHA-256"},!1,["sign"]),a=await crypto.subtle.sign("HMAC",n,new TextEncoder().encode(e));return new Uint8Array(a)}async function xt(t,e,n=1){let a={u:e,ep:n,exp:Math.floor(Date.now()/1e3)+zn},r=Fn(new TextEncoder().encode(JSON.stringify(a))),o=Fn(await Bn(t,r));return`${r}.${o}`}async function qn(t,e){if(!t||!e)return null;let n=e.split(".");if(n.length!==2)return null;let[a,r]=n,o=Hn(r);if(!o)return null;let s=await Bn(t,a);if(!sn(o,s))return null;let i=Hn(a);if(!i)return null;try{let c=JSON.parse(new TextDecoder().decode(i));return typeof c?.u!="string"||typeof c?.ep!="number"||typeof c?.exp!="number"||c.exp<=Math.floor(Date.now()/1e3)?null:{u:c.u,ep:c.ep,exp:c.exp}}catch{return null}}async function st(t,e){let n=e?.trim();if(n&&n.length>=16)return n;let a=()=>t.prepare("SELECT json_extract(data,'$.secret') AS secret FROM crm_records WHERE kind='auth_config' AND id='hmac_secret'").first(),r=await a();if(r?.secret)return r.secret;let o=rn(crypto.getRandomValues(new Uint8Array(32)));return await t.prepare("INSERT OR IGNORE INTO crm_records(kind,id,data,version) VALUES('auth_config','hmac_secret',?,1)").bind(JSON.stringify({secret:o})).run(),(await a())?.secret||o}function Gn(t){let e=t.headers.get("authorization")?.trim();if(e&&/^Bearer\s+/i.test(e))return e.slice(7).trim()||null;let n=t.headers.get("x-ids-session")?.trim();if(n)return n;let a=t.headers.get("cookie")||"";for(let r of a.split(";")){let o=r.indexOf("=");if(o<0)continue;if(r.slice(0,o).trim()===on)try{return decodeURIComponent(r.slice(o+1).trim())||null}catch{return null}}return null}function kt(t,e){return[`${on}=${encodeURIComponent(t)}`,"Path=/","HttpOnly",`Max-Age=${zn}`,e?"SameSite=Lax; Secure":"SameSite=Lax"].join("; ")}function Wn(t){return[`${on}=`,"Path=/","HttpOnly","Max-Age=0",t?"SameSite=Lax; Secure":"SameSite=Lax"].join("; ")}var oo=["sale","saleadmin","director","supervisor"],ln=u.enum(oo),X="adminroot",Pt="admin01",F=class extends Error{constructor(n,a){super(a);this.status=n}},Xe=()=>new F(409,"Quy\u1EC1n \u0111\xE3 thay \u0111\u1ED5i ho\u1EB7c m\xE3 Sale \u0111ang \u0111\u01B0\u1EE3c s\u1EED d\u1EE5ng. H\xE3y t\u1EA3i l\u1EA1i danh s\xE1ch t\xE0i kho\u1EA3n."),he=t=>t.meta.changes===1,St=u.string().trim().min(1).max(120).regex(/^[^\u0000-\u001f\u007f]+$/u),so=u.object({fullName:St.optional(),email:u.string().trim().toLowerCase().email().max(254),role:ln,rep:u.string().trim().max(40),active:u.boolean(),version:u.number().int().min(0)});function io(t,e=!0){if(!e)return null;let n=t.headers.get("oai-authenticated-user-id")?.trim(),a=t.headers.get("oai-authenticated-user-email")?.trim().toLowerCase();return n&&a?{id:n,email:a}:null}function we(t){let e=ln.safeParse(t==="admin"?"saleadmin":t);return e.success?e.data:null}function Kn(t){if(t.role!=="root")throw new F(403,"Ch\u1EC9 Admin Root \u0111\u01B0\u1EE3c qu\u1EA3n l\xFD t\xE0i kho\u1EA3n.")}function it(t,e){if(t.fullName)return t.fullName;let n=t.role==="sale"&&Object.hasOwn(e,t.rep)?e[t.rep]:"";return n===t.rep?"":n}function co(t,e){let n=JSON.parse(t.data);return{email:t.id,fullName:it(n,e),role:we(n.role),rep:n.rep,active:n.active,bound:!!n.userId,version:t.version}}async function Re(t){let e="kind='role_schema' AND id='account_roles_v2'";if(await t.prepare("SELECT 1 FROM crm_records WHERE "+e).first())return;let n="NOT EXISTS (SELECT 1 FROM crm_records WHERE "+e+")",a=[t.prepare(`UPDATE crm_records SET id='legacy-'||lower(hex(randomblob(12))),
      data=json_remove(data,'$.claimDigest','$.expiresAt'),version=version+1
      WHERE kind='role_named' AND (id='adminroot'
        OR (id='saleadmin01' AND json_extract(data,'$.role') NOT IN ('admin','saleadmin'))
        OR (id='giamdoc01' AND json_extract(data,'$.role')<>'director')) AND ${n}`),t.prepare("DELETE FROM crm_records WHERE kind='role_named' AND id='admin01' AND "+n),t.prepare(`UPDATE crm_records SET data=json_set(data,'$.role','saleadmin'),version=version+1
      WHERE kind IN ('role_named','role_grant') AND json_extract(data,'$.role')='admin' AND ${n}`),t.prepare(`UPDATE crm_records SET data=json_set(data,'$.role','supervisor'),version=version+1
      WHERE kind='role_named' AND id='giamsat01' AND json_extract(data,'$.role')='director' AND ${n}`)];for(let[r,o]of[[X,"root"],["saleadmin01","saleadmin"],["giamdoc01","director"],["giamsat01","supervisor"]])a.push(t.prepare(`INSERT OR IGNORE INTO crm_records(kind,id,data,version)
      SELECT 'role_named',?,?,1 WHERE ${n}`).bind(r,JSON.stringify({role:o,rep:"",active:!0})));a.push(t.prepare("INSERT OR IGNORE INTO crm_records(kind,id,data,version) VALUES('role_schema','account_roles_v2','{}',1)")),await t.batch(a)}async function Zn(t,e={}){if(await Re(t),e.adminPassword?.trim())return!1;let n=await t.prepare("SELECT json_extract(data,'$.passwordHash') AS passwordHash, json_extract(data,'$.userId') AS userId FROM crm_records WHERE kind='role_named' AND id=?").bind(X).first();return n?.passwordHash||n?.userId?!1:!await t.prepare("SELECT 1 FROM crm_records WHERE kind='role_owner' LIMIT 1").first()}async function lo(t,e,n,a){let r=Gn(t);if(!r)return null;await Re(e);let o=await st(e,a.authSecret),s=await qn(o,r);if(!s)return null;let i=await e.prepare("SELECT id,data,version FROM crm_records WHERE kind='role_named' AND id=?").bind(s.u).first();if(!i)return null;let c=JSON.parse(i.data),d=c.sessionEpoch||1;if(s.ep!==d||c.active===!1)return null;let l=i.id===X,h=l?"root":we(c.role);if(!h)return null;let g=c.userId||`local:${i.id}`;return!c.userId&&!l&&await e.prepare("UPDATE crm_records SET data=json_set(data,'$.userId',?),version=version+1 WHERE kind='role_named' AND id=? AND version=? AND json_extract(data,'$.userId') IS NULL").bind(g,i.id,i.version).run(),{username:i.id,fullName:l?c.fullName||"Qu\u1EA3n tr\u1ECB h\u1EC7 th\u1ED1ng":it(c,n),authenticated:!0,email:c.boundEmail||"",role:h,rep:h==="sale"?c.rep:"",userId:g,authSource:"standalone"}}async function Mt(t,e,n,a={},r={}){let o=await lo(t,e,a,r);if(o)return o;let s=io(t,r.allowGatewayIdentity!==!1),i=s?!1:await Zn(e,{...r,ownerEmail:n}),c={username:"",fullName:"",authenticated:!!s,email:s?.email??"",role:null,rep:"",userId:s?.id??"",authSource:s?"chatgpt":null,needsBootstrap:i};if(!s)return c;if(await Re(e),n){let x=()=>e.prepare("SELECT json_extract(data,'$.userId') AS userId FROM crm_records WHERE kind='role_owner' AND id=?").bind(n).first(),f=await x();if(s.email===n&&!f&&(await e.prepare("INSERT OR IGNORE INTO crm_records(kind,id,data,version) VALUES('role_owner',?,?,1)").bind(n,JSON.stringify({userId:s.id})).run(),f=await x()),f?.userId===s.id){let k=await e.prepare("SELECT json_extract(data,'$.userId') AS userId, json_extract(data,'$.fullName') AS fullName FROM crm_records WHERE kind='role_named' AND id=?").bind(X).first();return k&&k.userId!==s.id&&await e.prepare("UPDATE crm_records SET data=json_set(data,'$.userId',?),version=version+1 WHERE kind='role_named' AND id=? AND COALESCE(json_extract(data,'$.userId'),'')<>?").bind(s.id,X,s.id).run(),{...c,username:X,fullName:k?.fullName||"",role:"root"}}if(s.email===n)return c}let d=await e.prepare("SELECT id,data,version FROM crm_records WHERE kind='role_named' AND id NOT IN (?,?) AND json_extract(data,'$.userId')=? LIMIT 1").bind(X,Pt,s.id).first();if(d){let x=JSON.parse(d.data),f=x.active?we(x.role):null;return{...c,username:d.id,fullName:f?it(x,a):"",role:f,rep:f==="sale"?x.rep:""}}let h=await e.prepare("SELECT id,data,version FROM crm_records WHERE kind='role_grant' AND json_extract(data,'$.userId')=? LIMIT 1").bind(s.id).first()??await e.prepare("SELECT id,data,version FROM crm_records WHERE kind='role_grant' AND id=?").bind(s.email).first();if(!h)return c;let g=JSON.parse(h.data);if(!g.active||!we(g.role)||g.userId&&g.userId!==s.id||!g.userId&&(await e.prepare("UPDATE crm_records SET data=json_set(data,'$.userId',?),version=version+1 WHERE kind='role_grant' AND id=? AND version=? AND json_extract(data,'$.active')=1 AND json_extract(data,'$.userId') IS NULL").bind(s.id,h.id,h.version).run(),h=await e.prepare("SELECT id,data,version FROM crm_records WHERE kind='role_grant' AND id=?").bind(h.id).first(),!h||(g=JSON.parse(h.data),!g.active||g.userId!==s.id)))return c;let C=we(g.role);return{...c,fullName:it(g,a),role:C,rep:C==="sale"?g.rep:""}}async function Jn(t,e,n){let{results:a}=await t.prepare("SELECT id,data,version FROM crm_records WHERE kind='role_grant' ORDER BY id").all(),r=e?await t.prepare(`SELECT json_extract(data,'$.fullName') AS fullName,
    EXISTS (SELECT 1 FROM crm_records WHERE kind='role_owner' AND id=?) AS bound
    FROM crm_records WHERE kind='role_named' AND id=?`).bind(e,X).first():null,o=a.map(c=>co(c,n)),{results:s}=await t.prepare("SELECT DISTINCT json_extract(data,'$.rep') AS rep FROM crm_records WHERE kind='customer'").all(),i=new Set([...Object.keys(n),...s.map(c=>c.rep),...o.map(c=>c.rep)].filter(Boolean));return{accounts:[...e?[{email:e,fullName:r?.fullName||"",role:"root",rep:"",active:!0,bound:!!r?.bound,version:0,bootstrap:!0}]:[],...o],reps:[...i].sort().map(c=>({code:c,name:n[c]||c}))}}async function Xn(t,e,n,a,r){Kn(n);let o=so.parse(await t.json()),s=o.role==="sale"?o.rep:"",i=n.userId;if(o.email===a||n.email&&o.email===n.email)throw new F(403,"Kh\xF4ng th\u1EC3 thay \u0111\u1ED5i t\xE0i kho\u1EA3n ch\u1EE7 h\u1EC7 th\u1ED1ng ho\u1EB7c quy\u1EC1n c\u1EE7a ch\xEDnh m\xECnh.");if(o.role==="sale"&&!r(s))throw new F(400,"M\xE3 Sale kh\xF4ng h\u1EE3p l\u1EC7.");if(await e.prepare("SELECT 1 FROM crm_records WHERE kind='role_named' AND json_extract(data,'$.boundEmail')=? LIMIT 1").bind(o.email).first())throw new F(409,"Danh t\xEDnh n\xE0y \u0111\xE3 li\xEAn k\u1EBFt v\u1EDBi m\u1ED9t t\xEAn t\xE0i kho\u1EA3n CRM.");let d=JSON.stringify({role:o.role,rep:s,active:o.active,fullName:o.fullName}),l=Lt("role_grant"),h=o.active&&o.role==="sale"?1:0,g;if(o.version===0?g=await e.prepare("INSERT OR IGNORE INTO crm_records(kind,id,data,version) SELECT 'role_grant',?,?,1 WHERE (?=0 OR "+l+")").bind(o.email,d,h,o.email,s).run():g=await e.prepare("UPDATE crm_records SET data=json_patch(data,?),version=version+1 WHERE kind='role_grant' AND id=? AND version=? AND COALESCE(json_extract(data,'$.userId'),'')<>? AND (?=0 OR "+l+")").bind(d,o.email,o.version,i,h,o.email,s).run(),!he(g))throw Xe();return{ok:!0}}function Vn(t){return t?t.split("-").reverse().join("/"):""}function un(t,e,n){let a=new Map;for(let o of t)o[2]===n&&a.set(String(o[0]),o);for(let o of e){if(o.kind!=="customer")continue;let s=o.data;if(s.rep!==n){a.delete(o.id);continue}a.set(o.id,[o.id,s.name,s.rep,s.segment,s.area,Vn(s.lastBuy),Vn(s.lastContact),s.contacts,s.target,s.actual,s.status,s.feedback])}let r=e.filter(o=>o.data.rep===n&&(o.kind==="customer"||o.kind==="proposal"||o.kind==="care"&&a.has(o.data.code)));return{directory:[...a.values()],rows:r}}var _e=u.string().trim().toLowerCase().regex(/^[a-z][a-z0-9_.-]{2,39}$/),uo=u.discriminatedUnion("action",[u.object({action:u.literal("save"),username:_e,fullName:St.optional(),password:Ze.optional(),version:u.number().int().min(0),role:ln,rep:u.string().trim().max(40),active:u.boolean()}),u.object({action:u.literal("rename"),username:_e,version:u.number().int().positive(),fullName:St,password:Ze.optional()}),u.object({action:u.literal("set-password"),username:_e,version:u.number().int().positive(),password:Ze}),u.object({action:u.literal("issue"),username:_e,version:u.number().int().positive()}),u.object({action:u.literal("reset"),username:_e,version:u.number().int().positive()})]),Lt=t=>`NOT EXISTS (
  SELECT 1 FROM crm_records WHERE kind IN ('role_named','role_grant') AND NOT (kind='${t}' AND id=?)
  AND json_extract(data,'$.role')='sale' AND json_extract(data,'$.rep')=? AND json_extract(data,'$.active')=1)`;async function jt(t,e){await Re(t);let{results:n}=await t.prepare(`SELECT id,json_extract(data,'$.rep') AS rep,json_extract(data,'$.seedRep') AS seedRep
    FROM crm_records WHERE kind='role_named'`).all(),a=new Set(n.map(i=>i.id)),r=new Set(n.flatMap(i=>[i.rep,i.seedRep]).filter(Boolean)),o=n.reduce((i,c)=>{let d=/^salerep(\d+)$/.exec(c.id);if(!d)return i;let l=Number(d[1]);return Number.isSafeInteger(l)&&l<1e6?Math.max(i,l):i},0),s=[];for(let i of Object.keys(e).sort()){if(r.has(i))continue;let c;do c="salerep"+String(++o).padStart(2,"0");while(a.has(c));s.push({username:c,role:"sale",rep:i})}s.length&&await t.batch(s.map(i=>t.prepare(`INSERT OR IGNORE INTO crm_records(kind,id,data,version)
    SELECT 'role_named',?,json_object('role',?,'rep',?,'seedRep',?,'active',json(CASE WHEN ?<>'sale' OR ${Lt("role_named")}
      THEN 'true' ELSE 'false' END)),1`).bind(i.username,i.role,i.rep,i.rep,i.role,i.username,i.rep)))}function po(t,e){let n=JSON.parse(t.data),a=t.id===X;return{username:t.id,fullName:it(n,e),role:a?"root":we(n.role),rep:n.rep,active:n.active,bound:!!(n.userId||n.passwordHash),hasPassword:!!n.passwordHash,version:t.version,bootstrap:a,expiresAt:n.expiresAt??null}}async function Qn(t,e){await Re(t);let{results:n}=await t.prepare("SELECT id,data,version FROM crm_records WHERE kind='role_named' ORDER BY id").all(),a=n.map(s=>po(s,e)),{results:r}=await t.prepare("SELECT DISTINCT json_extract(data,'$.rep') AS rep FROM crm_records WHERE kind='customer'").all(),o=new Set([...Object.keys(e),...r.map(s=>s.rep),...a.map(s=>s.rep)].filter(Boolean));return{accounts:a,reps:[...o].sort().map(s=>({code:s,name:e[s]||s}))}}async function pn(t,e){let n=new TextEncoder().encode(t+"\0"+e.replace(/[\s-]/g,"").toUpperCase()),a=new Uint8Array(await crypto.subtle.digest("SHA-256",n));return Array.from(a,r=>r.toString(16).padStart(2,"0")).join("")}function mo(){let t=crypto.getRandomValues(new Uint8Array(16));return Array.from(t,e=>e.toString(16).padStart(2,"0")).join("").toUpperCase().match(/.{4}/g).join("-")}async function Yn(t,e,n,a){Kn(n);let r=uo.parse(await t.json());if(r.action==="rename"){let l={fullName:r.fullName};if(r.password){let g=await Je(r.password);l.passwordHash=g.hash,l.passwordSalt=g.salt,l.passwordIterations=g.iterations}let h=await e.prepare(`UPDATE crm_records SET data=json_patch(data,?),version=version+1
      WHERE kind='role_named' AND id=? AND version=?`).bind(JSON.stringify(l),r.username,r.version).run();if(!he(h))throw new F(409,"T\xE0i kho\u1EA3n \u0111\xE3 thay \u0111\u1ED5i. H\xE3y t\u1EA3i l\u1EA1i danh s\xE1ch tr\u01B0\u1EDBc khi l\u01B0u h\u1ECD v\xE0 t\xEAn.");return{ok:!0}}if(r.action==="set-password"){let l=await e.prepare("SELECT data FROM crm_records WHERE kind='role_named' AND id=? AND version=?").bind(r.username,r.version).first();if(!l)throw Xe();let h=JSON.parse(l.data),g=await Je(r.password),C={passwordHash:g.hash,passwordSalt:g.salt,passwordIterations:g.iterations,sessionEpoch:(h.sessionEpoch||1)+1,userId:h.userId||`local:${r.username}`,claimDigest:null,expiresAt:null},x=await e.prepare(`UPDATE crm_records SET data=json_patch(data,?),version=version+1
      WHERE kind='role_named' AND id=? AND version=?`).bind(JSON.stringify(C),r.username,r.version).run();if(!he(x))throw Xe();return{ok:!0}}if([X,Pt,n.username].includes(r.username))throw new F(403,"T\xEAn t\xE0i kho\u1EA3n n\xE0y \u0111\u01B0\u1EE3c d\xE0nh cho ch\u1EE7 h\u1EC7 th\u1ED1ng.");if(r.action==="issue"){let l=mo(),h=new Date(Date.now()+1440*60*1e3).toISOString(),g=await e.prepare(`UPDATE crm_records SET data=json_patch(data,?),version=version+1
      WHERE kind='role_named' AND id=? AND version=? AND json_extract(data,'$.active')=1 AND (json_extract(data,'$.userId') IS NULL OR substr(json_extract(data,'$.userId'),1,6)='local:')`).bind(JSON.stringify({claimDigest:await pn(r.username,l),expiresAt:h}),r.username,r.version).run();if(!he(g))throw Xe();return{ok:!0,username:r.username,code:l,expiresAt:h}}if(r.action==="reset"){let l=await e.prepare(`UPDATE crm_records SET
      data=json_set(json_remove(data,'$.userId','$.boundEmail','$.claimDigest','$.expiresAt','$.passwordHash','$.passwordSalt','$.passwordIterations'),
        '$.sessionEpoch', COALESCE(json_extract(data,'$.sessionEpoch'),1)+1),
      version=version+1
      WHERE kind='role_named' AND id=? AND version=? AND COALESCE(json_extract(data,'$.userId'),'')<>?`).bind(r.username,r.version,n.userId).run();if(!he(l))throw Xe();return{ok:!0}}let o=r.role==="sale"?r.rep:"";if(r.role==="sale"&&!a(o))throw new F(400,"M\xE3 Sale kh\xF4ng h\u1EE3p l\u1EC7.");let s={role:r.role,rep:o,active:r.active};if(r.fullName!==void 0&&(s.fullName=r.fullName),r.password){let l=await Je(r.password);s.passwordHash=l.hash,s.passwordSalt=l.salt,s.passwordIterations=l.iterations,s.userId=`local:${r.username}`,s.claimDigest=null,s.expiresAt=null}let i=JSON.stringify(s),c=r.active&&r.role==="sale"?1:0,d;if(r.version===0?d=await e.prepare(`INSERT OR IGNORE INTO crm_records(kind,id,data,version) SELECT 'role_named',?,?,1 WHERE (?=0 OR ${Lt("role_named")})`).bind(r.username,i,c,r.username,o).run():d=await e.prepare(`UPDATE crm_records SET data=json_patch(CASE
      WHEN json_extract(data,'$.role')=? AND json_extract(data,'$.rep')=? AND json_extract(data,'$.active')=?
        THEN data ELSE json_remove(data,'$.claimDigest','$.expiresAt') END,?),version=version+1
      WHERE kind='role_named' AND id=? AND version=? AND COALESCE(json_extract(data,'$.userId'),'')<>? AND (?=0 OR ${Lt("role_named")})`).bind(r.role,o,Number(r.active),i,r.username,r.version,n.userId,c,r.username,o).run(),!he(d))throw Xe();return{ok:!0}}async function ea(t,e,n,a){let{username:r,code:o}=u.object({username:_e,code:u.string().trim().min(1).max(96)}).parse(await t.json());if(!n.authenticated||n.authSource!=="chatgpt"||!n.userId)throw new F(401,"Vui l\xF2ng \u0111\u0103ng nh\u1EADp ho\u1EB7c \u0111\u1EB7t m\u1EADt kh\u1EA9u k\xE8m m\xE3 k\xEDch ho\u1EA1t.");let s=()=>new F(403,"T\xEAn t\xE0i kho\u1EA3n ho\u1EB7c m\xE3 k\xEDch ho\u1EA1t ch\u01B0a \u0111\xFAng, \u0111\xE3 h\u1EBFt h\u1EA1n ho\u1EB7c \u0111\xE3 s\u1EED d\u1EE5ng.");if([X,Pt].includes(r)||a&&n.email===a)throw s();if(n.role||n.username)throw new F(409,"Danh t\xEDnh \u0111\u0103ng nh\u1EADp \u0111\xE3 \u0111\u01B0\u1EE3c li\xEAn k\u1EBFt. Li\xEAn h\u1EC7 Admin Root n\u1EBFu c\u1EA7n \u0111\u1ED5i t\xE0i kho\u1EA3n.");let i=await e.prepare(`UPDATE crm_records SET
    data=json_remove(json_patch(data,?),'$.claimDigest','$.expiresAt'),version=version+1
    WHERE kind='role_named' AND id=? AND json_extract(data,'$.role') IN ('sale','saleadmin','director','supervisor')
    AND json_extract(data,'$.claimDigest')=?
    AND json_extract(data,'$.expiresAt')>? AND json_extract(data,'$.active')=1
    AND json_extract(data,'$.userId') IS NULL AND NOT EXISTS (
      SELECT 1 FROM crm_records WHERE (kind IN ('role_named','role_grant','role_owner') AND json_extract(data,'$.userId')=?)
        OR (kind='role_grant' AND id=?))`).bind(JSON.stringify({userId:n.userId,boundEmail:n.email}),r,await pn(r,o),new Date().toISOString(),n.userId,n.email).run();if(!he(i))throw s();let c=await e.prepare("SELECT json_extract(data,'$.role') AS role FROM crm_records WHERE kind='role_named' AND id=? AND json_extract(data,'$.userId')=?").bind(r,n.userId).first(),d=c&&we(c.role);if(!d)throw s();return{ok:!0,username:r,role:d}}async function ta(t,e,n={}){if(await Re(e),!await Zn(e,n))throw new F(409,"H\u1EC7 th\u1ED1ng \u0111\xE3 \u0111\u01B0\u1EE3c kh\u1EDFi t\u1EA1o qu\u1EA3n tr\u1ECB vi\xEAn tr\u01B0\u1EDBc \u0111\xF3.");let a=u.object({fullName:St.optional(),password:Ze}).parse(await t.json()),r=await Je(a.password),o=JSON.stringify({role:"root",rep:"",active:!0,fullName:a.fullName||"Admin Root",userId:`local:${X}`,passwordHash:r.hash,passwordSalt:r.salt,passwordIterations:r.iterations,sessionEpoch:1}),s=await e.prepare(`UPDATE crm_records SET data=json_patch(data,?),version=version+1
    WHERE kind='role_named' AND id=? AND json_extract(data,'$.passwordHash') IS NULL AND json_extract(data,'$.userId') IS NULL`).bind(o,X).run();if(!he(s))throw new F(409,"T\xE0i kho\u1EA3n Admin Root v\u1EEBa \u0111\u01B0\u1EE3c kh\u1EDFi t\u1EA1o. H\xE3y \u0111\u0103ng nh\u1EADp b\u1EB1ng m\u1EADt kh\u1EA9u.");let i=await st(e,n.authSecret),c=await xt(i,X,1);return{ok:!0,username:X,role:"root",token:c}}async function na(t,e,n,a={}){await Re(e);let{username:r,password:o}=u.object({username:_e,password:u.string().min(1).max(128)}).parse(await t.json()),s=()=>new F(401,"T\xEAn \u0111\u0103ng nh\u1EADp ho\u1EB7c m\u1EADt kh\u1EA9u ch\u01B0a \u0111\xFAng."),i=await e.prepare("SELECT id,data,version FROM crm_records WHERE kind='role_named' AND id=?").bind(r).first();if(!i)throw s();let c=JSON.parse(i.data);if(c.active===!1)throw new F(403,"T\xE0i kho\u1EA3n \u0111ang t\u1EA1m ng\u1EEBng truy c\u1EADp. Li\xEAn h\u1EC7 Admin Root.");let d=!1;if(c.passwordHash&&c.passwordSalt?d=await dn(o,c.passwordHash,c.passwordSalt,c.passwordIterations):r===X&&a.adminPassword?.trim()&&(d=cn(o,a.adminPassword.trim())),!d)throw s();let l=r===X,h=l?"root":we(c.role);if(!h)throw s();let g=c.sessionEpoch||1;c.userId||await e.prepare("UPDATE crm_records SET data=json_set(data,'$.userId',?),version=version+1 WHERE kind='role_named' AND id=? AND version=? AND json_extract(data,'$.userId') IS NULL").bind(`local:${r}`,r,i.version).run();let C=await st(e,a.authSecret),x=await xt(C,r,g);return{ok:!0,username:r,role:h,rep:h==="sale"?c.rep:"",fullName:l?c.fullName||"Qu\u1EA3n tr\u1ECB h\u1EC7 th\u1ED1ng":it(c,n),token:x}}async function aa(t,e,n={}){await Re(e);let{username:a,code:r,password:o,fullName:s}=u.object({username:_e,code:u.string().trim().min(1).max(96),password:Ze,fullName:St.optional()}).parse(await t.json()),i=()=>new F(403,"T\xEAn t\xE0i kho\u1EA3n ho\u1EB7c m\xE3 k\xEDch ho\u1EA1t ch\u01B0a \u0111\xFAng, \u0111\xE3 h\u1EBFt h\u1EA1n ho\u1EB7c \u0111\xE3 s\u1EED d\u1EE5ng.");if([X,Pt].includes(a))throw i();let c=await e.prepare("SELECT id,data,version FROM crm_records WHERE kind='role_named' AND id=?").bind(a).first();if(!c)throw i();let d=JSON.parse(c.data),l=(d.sessionEpoch||1)+1,h=await Je(o),g={userId:`local:${a}`,passwordHash:h.hash,passwordSalt:h.salt,passwordIterations:h.iterations,sessionEpoch:l};s&&(g.fullName=s);let C=await e.prepare(`UPDATE crm_records SET
    data=json_remove(json_patch(data,?),'$.claimDigest','$.expiresAt'),version=version+1
    WHERE kind='role_named' AND id=? AND version=? AND json_extract(data,'$.role') IN ('sale','saleadmin','director','supervisor')
    AND json_extract(data,'$.claimDigest')=?
    AND json_extract(data,'$.expiresAt')>? AND json_extract(data,'$.active')=1
    AND (json_extract(data,'$.userId') IS NULL OR substr(json_extract(data,'$.userId'),1,6)='local:')`).bind(JSON.stringify(g),a,c.version,await pn(a,r),new Date().toISOString()).run();if(!he(C))throw i();let x=we(d.role);if(!x)throw i();let f=await st(e,n.authSecret),k=await xt(f,a,l);return{ok:!0,username:a,role:x,token:k}}async function ra(t,e,n,a={}){if(!n.authenticated||!n.username)throw new F(401,"Vui l\xF2ng \u0111\u0103ng nh\u1EADp \u0111\u1EC3 \u0111\u1ED5i m\u1EADt kh\u1EA9u.");let{currentPassword:r,newPassword:o}=u.object({currentPassword:u.string().min(1).max(128),newPassword:Ze}).parse(await t.json()),s=await e.prepare("SELECT id,data,version FROM crm_records WHERE kind='role_named' AND id=?").bind(n.username).first();if(!s)throw new F(404,"Kh\xF4ng t\xECm th\u1EA5y t\xE0i kho\u1EA3n.");let i=JSON.parse(s.data);if(n.authSource==="standalone"){let x=!1;if(i.passwordHash&&i.passwordSalt?x=await dn(r,i.passwordHash,i.passwordSalt,i.passwordIterations):n.username===X&&a.adminPassword?.trim()&&(x=cn(r,a.adminPassword.trim())),!x)throw new F(401,"M\u1EADt kh\u1EA9u hi\u1EC7n t\u1EA1i ch\u01B0a \u0111\xFAng.")}let c=(i.sessionEpoch||1)+1,d=await Je(o),l=JSON.stringify({passwordHash:d.hash,passwordSalt:d.salt,passwordIterations:d.iterations,sessionEpoch:c,userId:i.userId||`local:${n.username}`}),h=await e.prepare("UPDATE crm_records SET data=json_patch(data,?),version=version+1 WHERE kind='role_named' AND id=? AND version=?").bind(l,n.username,s.version).run();if(!he(h))throw Xe();let g=await st(e,a.authSecret);return{ok:!0,token:await xt(g,n.username,c)}}var Ft=u.string().trim().regex(/^\d{10}$/),Ht=u.string().trim().min(1).max(100),zt=u.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine(t=>{let e=new Date(t+"T00:00:00Z");return Number.isFinite(e.getTime())&&e.toISOString().slice(0,10)===t}),Tt=u.number().int().nonnegative(),Ct=u.object({code:Ft,invoice:Ht,dueDate:zt,outstanding:u.number().int().nonnegative().safe(),note:u.string().trim().max(3e3)});var oa=1e3,ho=Ct.extend({note:Ct.shape.note.default("")}),go=u.object({rows:u.array(u.unknown()).min(1).max(oa),versions:u.array(Tt).max(oa).optional()}),fo={code:"M\xE3 kh\xE1ch h\xE0ng (10 ch\u1EEF s\u1ED1)",invoice:"S\u1ED1 h\xF3a \u0111\u01A1n",dueDate:"H\u1EA1n thanh to\xE1n",outstanding:"S\u1ED1 ti\u1EC1n c\xF2n n\u1EE3 (\u0111\u1ED3ng nguy\xEAn, t\u1EEB 0 tr\u1EDF l\xEAn)",note:"Ghi ch\xFA (t\u1ED1i \u0111a 3.000 k\xFD t\u1EF1)"},bo="H\xF3a \u0111\u01A1n \u0111\xE3 thay \u0111\u1ED5i sau khi xem tr\u01B0\u1EDBc. H\xE3y \u0111\u1ED1i chi\u1EBFu l\u1EA1i c\xF4ng n\u1EE3.";function yo(t,e){let n=[];for(let[a,r]of t.entries()){let o=r?.rowNumber,s=o&&Number.isSafeInteger(o)&&o>=2?o:a+2,i=ho.safeParse(r);if(!i.success){let d=i.error.issues.map(l=>fo[String(l.path[0])]||"D\xF2ng d\u1EEF li\u1EC7u");e.push({row:s,message:"Ki\u1EC3m tra "+[...new Set(d)].join(", ")+"."});continue}let c=i.data;n.push({id:c.code+"/"+c.invoice,debt:c,row:s,index:a})}return n}async function sa(t,e,n,a,r){let o=[...a],s=[...new Set(e.map(y=>y.id))],i=[...new Set(e.map(y=>y.debt.code).filter(y=>!t.known.has(y)))],[c,d]=await t.db.batch([t.db.prepare("SELECT id FROM crm_records WHERE kind='customer' AND id IN (SELECT value FROM json_each(?))").bind(JSON.stringify(i)),t.db.prepare("SELECT id,data,version FROM crm_records WHERE kind='commerce_debt' AND id IN (SELECT value FROM json_each(?))").bind(JSON.stringify(s))]),l=new Set([...t.known,...c.results.map(y=>String(y.id))]),h=new Map(d.results.map(y=>[y.id,y])),g=Array(n).fill(0),C=[],x=new Map,f=0,k=0,R=0;for(let y of e){let{id:O,debt:P,row:B,index:z}=y;if(!l.has(P.code)){o.push({row:B,message:"M\xE3 kh\xE1ch "+P.code+" ch\u01B0a c\xF3 trong CRM."});continue}let A=h.get(O),T=A?JSON.parse(A.data):null,M=A?.version||0;g[z]=M;let H={...P,note:P.note||T?.note||""},Q=JSON.stringify(H),W=T?.outstanding===H.outstanding&&T.dueDate===H.dueDate&&T.note===H.note,p=x.get(O);if(p&&p.write.body!==Q){o.push({row:B,message:"C\xF9ng m\xE3 kh\xE1ch v\xE0 s\u1ED1 h\xF3a \u0111\u01A1n v\u1EDBi d\xF2ng "+p.firstRow+" nh\u01B0ng d\u1EEF li\u1EC7u kh\xE1c nhau."});continue}if(r&&r[z]!==M&&!W){o.push({row:B,message:bo});continue}let I=p||W?"unchanged":T?"update":"insert";C.push({row:B,action:I,previous:T?{dueDate:T.dueDate,outstanding:T.outstanding,note:T.note}:null}),I==="insert"?f++:I==="update"?k++:R++,p||x.set(O,{firstRow:B,write:{id:O,body:Q,expected:M,seeded:t.known.has(P.code)}})}let v=!o.length;return{writes:[...x.values()].map(y=>y.write),result:{ok:v,inserted:v?f:0,updated:v?k:0,unchanged:R,issues:o,versions:g,details:C}}}async function vo(t,e){let n=[];for(let o=0;o<e.length;o+=40)n.push(JSON.stringify(e.slice(o,o+40)));let r=`WITH input AS MATERIALIZED (
      SELECT json_extract(value,'$.id') AS id,json_extract(value,'$.body') AS body,
        json_extract(value,'$.expected') AS expected,json_extract(value,'$.seeded') AS seeded FROM (${n.map(()=>"SELECT value FROM json_each(?)").join(" UNION ALL ")})
    ), snapshot AS MATERIALIZED (
      SELECT i.*,coalesce(d.version,0) AS version,d.data AS current_data,
        i.seeded OR EXISTS (SELECT 1 FROM crm_records WHERE kind='customer' AND id=substr(i.id,1,10)) AS known
      FROM input AS i LEFT JOIN crm_records AS d ON d.kind='commerce_debt' AND d.id=i.id
    )
    INSERT INTO crm_records(kind,id,data,version)
    SELECT 'commerce_debt',s.id,s.body,1 FROM snapshot AS s
    WHERE s.current_data IS NOT s.body AND ${t.grant.sql}
      AND NOT EXISTS (SELECT 1 FROM snapshot WHERE NOT known OR (version<>expected AND current_data IS NOT body))
    ON CONFLICT(kind,id) DO UPDATE SET data=excluded.data,version=crm_records.version+1
    RETURNING version`;return t.db.prepare(r).bind(...n,...t.grant.args).all()}async function ia(t,e,n){let{rows:a,versions:r}=go.parse(await e.json());if(n&&r?.length!==a.length)throw new F(400,"Vui l\xF2ng xem tr\u01B0\u1EDBc \u0111\xFAng t\u1EC7p c\xF4ng n\u1EE3 r\u1ED3i x\xE1c nh\u1EADn nh\u1EADp.");let o=[],s=yo(a,o),{writes:i,result:c}=await sa(t,s,a.length,o,n?r:void 0);if(!n||!c.ok||!c.inserted&&!c.updated)return c;let d=await vo(t,i);if(!d.results.length){if(!await t.db.prepare("SELECT 1 WHERE "+t.grant.sql).bind(...t.grant.args).first())throw new F(403,"Quy\u1EC1n c\u1EADp nh\u1EADt d\u1EEF li\u1EC7u \u0111\xE3 thay \u0111\u1ED5i.");let h=await sa(t,s,a.length,o,r);if(!h.result.ok||h.result.unchanged===a.length)return h.result;throw new F(409,"C\xF4ng n\u1EE3 v\u1EEBa thay \u0111\u1ED5i. Vui l\xF2ng xem tr\u01B0\u1EDBc l\u1EA1i t\u1EC7p.")}let l=d.results.filter(h=>h.version===1).length;return{...c,inserted:l,updated:d.results.length-l,unchanged:a.length-d.results.length}}var wo=u.string().trim().min(1).max(240),xo=u.object({code:Ft,invoice:Ht,line:u.number().int().positive().max(1e7),date:zt,sku:Ht,product:wo,liters:u.number().nonnegative().max(1e9).refine(t=>Number(t.toFixed(6))===t),parts:u.number().int().nonnegative().max(1e7).default(0)}).refine(t=>t.liters>0||t.parts>0,{message:"D\xF2ng h\xF3a \u0111\u01A1n c\u1EA7n c\xF3 S\u1ED1 l\xEDt > 0 ho\u1EB7c Ph\u1EE5 t\xF9ng (chi\u1EBFc) > 0.",path:["liters"]}),ko=u.object({id:u.string().regex(/^[\w-]{1,64}$/).optional(),version:Tt,label:u.string().trim().min(1).max(160),active:u.boolean()}),So=Ct.extend({version:Tt}),da=u.enum(["\u0110\xE3 mua","Ch\u01B0a mua"]),Ut=t=>t.normalize("NFC").trim().toLocaleLowerCase("vi"),ne=(t,e)=>{throw new F(t,e)},la="D\u1EEF li\u1EC7u \u0111\xE3 thay \u0111\u1ED5i. Vui l\xF2ng t\u1EA3i l\u1EA1i v\xE0 ki\u1EC3m tra tr\u01B0\u1EDBc khi l\u01B0u.",Et=()=>new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Ho_Chi_Minh"}).format(new Date),De=t=>Number(t.toFixed(6)),To=[["reason-ton-kho","C\xF2n t\u1ED3n kho"],["reason-cong-no","C\xF4ng n\u1EE3 ch\u01B0a t\u1EA5t to\xE1n"],["reason-doi-thu","Mua h\xE0ng \u0111\u1ED1i th\u1EE7"],["reason-vang-khach","Garage v\u1EAFng kh\xE1ch"],["reason-cho-ctkm","Ch\u1EDD ch\u01B0\u01A1ng tr\xECnh khuy\u1EBFn m\xE3i"]];async function ct(t){if(await t.prepare("SELECT 1 FROM crm_records WHERE "+"kind='commerce_schema' AND id='starter_reasons_v1'").first())return;let n=await t.prepare("SELECT 1 FROM crm_records WHERE kind='commerce_reason' LIMIT 1").first(),a=[];if(!n)for(let[r,o]of To)a.push(t.prepare("INSERT OR IGNORE INTO crm_records(kind,id,data,version) VALUES('commerce_reason',?,?,2)").bind(r,JSON.stringify({label:o,key:Ut(o),active:!0})));a.push(t.prepare("INSERT OR IGNORE INTO crm_records(kind,id,data,version) VALUES('commerce_schema','starter_reasons_v1','{}',1)")),await t.batch(a)}function Ne(t){let e=t.reduce((n,a)=>n+BigInt(a),BigInt(0));return e<=BigInt(Number.MAX_SAFE_INTEGER)?Number(e):e.toString()}function Co(t,e){let n=new Set(["C\xF2n t\u1ED3n kho","C\xF4ng n\u1EE3","Mua h\xE0ng \u0111\u1ED1i th\u1EE7","Garage v\u1EAFng kh\xE1ch","Ch\u1EDD ch\u01B0\u01A1ng tr\xECnh"]),a=new Set(e.map(o=>Ut(o.label))),r=new Set;for(let o of t){let s=o[11];o[10]==="Ch\u01B0a mua"&&typeof s=="string"&&n.has(s)&&!a.has(Ut(s))&&r.add(s)}return[...r].sort((o,s)=>o.localeCompare(s,"vi"))}var mn="(version>1 OR substr(id,1,8)<>'starter-')";async function ua(t){return await ct(t),(await t.prepare("SELECT id,data,version FROM crm_records WHERE kind='commerce_reason' AND "+mn).all()).results.map(n=>{let a=JSON.parse(n.data);return{id:n.id,label:a.label,active:a.active,version:n.version}}).sort((n,a)=>n.label.localeCompare(a.label,"vi"))}async function pa(t,e,n){if(!e.buyStatus)return e.reasonId&&ne(400,"Vui l\xF2ng ch\u1ECDn k\u1EBFt qu\u1EA3 mua h\xE0ng cho l\xFD do n\xE0y."),delete e.reasonId,n?.buyStatus&&(e.buyStatus=n.buyStatus,n.reasonId&&(e.reasonId=n.reasonId,e.reasonLabel=n.reasonLabel)),null;if(e.buyStatus==="\u0110\xE3 mua")return delete e.reasonId,null;if(e.reasonId||ne(400,"Vui l\xF2ng ch\u1ECDn l\xFD do ch\u01B0a mua."),n?.buyStatus===e.buyStatus&&n?.reasonId===e.reasonId&&n?.reasonLabel)return e.reasonLabel=n.reasonLabel,null;let a=(await ua(t)).find(r=>r.id===e.reasonId&&r.active);return a?(e.reasonLabel=a.label,{sql:"EXISTS (SELECT 1 FROM crm_records WHERE kind='commerce_reason' AND id=? AND version=? AND json_extract(data,'$.active')=1)",args:[a.id,String(a.version)]}):ne(409,"L\xFD do n\xE0y kh\xF4ng c\xF3 trong danh m\u1EE5c \u0111ang s\u1EED d\u1EE5ng c\u1EE7a Sale Admin. H\xE3y t\u1EA3i l\u1EA1i danh s\xE1ch v\xE0 ch\u1ECDn l\u1EA1i.")}async function Eo(t,e){await ct(t.db);let n=ko.parse(await e.json());!!n.id!=n.version>0&&ne(400,"Phi\xEAn b\u1EA3n l\xFD do kh\xF4ng h\u1EE3p l\u1EC7.");let a=Ut(n.label),r=n.id?null:await t.db.prepare("SELECT id,version FROM crm_records WHERE kind='commerce_reason' AND NOT "+mn+" AND json_extract(data,'$.key')=? ORDER BY id LIMIT 1").bind(a).first(),o=n.id||r?.id||crypto.randomUUID(),s=r?.version??n.version,i=JSON.stringify({label:n.label,key:a,active:n.active}),c=t.grant.sql+" AND NOT EXISTS (SELECT 1 FROM crm_records WHERE kind='commerce_reason' AND "+mn+" AND id<>? AND json_extract(data,'$.key')=?)";return(s?await t.db.prepare("UPDATE crm_records SET data=?,version=version+1 WHERE kind='commerce_reason' AND id=? AND version=? AND "+c).bind(i,o,s,...t.grant.args,o,a).run():await t.db.prepare("INSERT INTO crm_records(kind,id,data,version) SELECT 'commerce_reason',?,?,2 WHERE "+c).bind(o,i,...t.grant.args,o,a).run()).meta.changes||ne(409,"L\xFD do b\u1ECB tr\xF9ng t\xEAn ho\u1EB7c v\u1EEBa \u0111\u01B0\u1EE3c c\u1EADp nh\u1EADt. Vui l\xF2ng t\u1EA3i l\u1EA1i."),{reason:{id:o,label:n.label,active:n.active,version:(s||1)+1}}}function ma(t,e,n){let a=t.outstanding===0?0:Math.max(0,Math.round((Date.parse(n)-Date.parse(t.dueDate))/864e5));return{...t,version:e,daysOverdue:a,status:t.outstanding===0?"\u0110\xE3 t\u1EA5t to\xE1n":a>0?"Qu\xE1 h\u1EA1n":"C\xF2n h\u1EA1n"}}async function hn(t,e,n){let a="SELECT id,data,version FROM crm_records WHERE kind='commerce_debt'",r=n?t.prepare(a+" AND id>=? AND id<?").bind(n+"/",n+"0"):t.prepare(a),{results:o}=await r.all();return o.map(s=>ma(JSON.parse(s.data),s.version,e)).sort((s,i)=>+(i.outstanding>0)-+(s.outstanding>0)||s.dueDate.localeCompare(i.dueDate)||s.invoice.localeCompare(i.invoice))}async function _o(t,e){let{version:n,...a}=So.parse(await e.json());await t.exists(a.code)||ne(400,"M\xE3 kh\xE1ch h\xE0ng ch\u01B0a c\xF3 trong CRM.");let r=a.code+"/"+a.invoice,o=JSON.stringify(a);return(n?await t.db.prepare("UPDATE crm_records SET data=?,version=version+1 WHERE kind='commerce_debt' AND id=? AND version=? AND "+t.grant.sql).bind(o,r,n,...t.grant.args).run():await t.db.prepare("INSERT OR IGNORE INTO crm_records(kind,id,data,version) SELECT 'commerce_debt',?,?,1 WHERE "+t.grant.sql).bind(r,o,...t.grant.args).run()).meta.changes||ne(409,la),{debt:ma(a,n+1,Et())}}var Ro=t=>t.code+"/"+JSON.stringify([t.invoice,t.line]),No={code:"M\xE3 kh\xE1ch h\xE0ng (10 ch\u1EEF s\u1ED1)",invoice:"S\u1ED1 ch\u1EE9ng t\u1EEB",line:"S\u1ED1 d\xF2ng ch\u1EE9ng t\u1EEB",date:"Ng\xE0y mua (YYYY-MM-DD)",sku:"M\xE3 s\u1EA3n ph\u1EA9m",product:"T\xEAn s\u1EA3n ph\u1EA9m",liters:"S\u1ED1 l\xEDt (>= 0, t\u1ED1i \u0111a 6 ch\u1EEF s\u1ED1 th\u1EADp ph\xE2n)",parts:"Ph\u1EE5 t\xF9ng (s\u1ED1 chi\u1EBFc nguy\xEAn >= 0)"};function ha(t){let e={code:t.code,invoice:t.invoice,line:t.line,date:t.date,sku:t.sku,product:t.product,liters:t.liters};return t.parts>0&&(e.parts=t.parts),JSON.stringify(e)}function Do(t){try{let e=JSON.parse(t);return ha({code:e.code,invoice:e.invoice,line:e.line,date:e.date,sku:e.sku,product:e.product,liters:Number(e.liters||0),parts:Number(e.parts||0)})}catch{return t}}async function ca(t,e){let n=[],a=new Map,r=new Set,o=0,s=Et();for(let[x,f]of e.entries()){let k=f?.rowNumber,R=k&&Number.isInteger(k)&&k>=2?k:x+2,v=xo.safeParse(f);if(!v.success){let z=v.error.issues.map(A=>No[String(A.path[0])]||A.message||"D\xF2ng d\u1EEF li\u1EC7u");n.push({row:R,message:"Ki\u1EC3m tra "+[...new Set(z)].join(", ")+"."});continue}let y=v.data;if(y.date>s){n.push({row:R,message:"Ng\xE0y mua \u0111ang \u1EDF t\u01B0\u01A1ng lai theo gi\u1EDD Vi\u1EC7t Nam."});continue}let O=Ro(y),P=ha(y),B=a.get(O);if(B){B.body!==P?n.push({row:R,message:"C\xF9ng kh\xE1ch, ch\u1EE9ng t\u1EEB v\xE0 s\u1ED1 d\xF2ng v\u1EDBi d\xF2ng "+B.row+" nh\u01B0ng n\u1ED9i dung kh\xE1c."}):o++;continue}a.set(O,{id:O,body:P,row:R}),r.add(y.code)}let i=[...a.values()],c=[...r].filter(x=>!t.known.has(x)),{results:d}=c.length?await t.db.prepare("SELECT id FROM crm_records WHERE kind='customer' AND id IN (SELECT value FROM json_each(?))").bind(JSON.stringify(c)).all():{results:[]},l=new Set(d.map(x=>x.id)),h=JSON.stringify(i),g=await t.db.prepare("SELECT id,data FROM crm_records WHERE kind='commerce_purchase' AND id IN (SELECT json_extract(value,'$.id') FROM json_each(?))").bind(h).all(),C=new Map(g.results.map(x=>[x.id,Do(x.data)]));for(let x of i){let f=x.id.slice(0,10);!t.known.has(f)&&!l.has(f)&&n.push({row:x.row,message:"M\xE3 kh\xE1ch "+f+" ch\u01B0a c\xF3 trong CRM."}),C.has(x.id)&&(C.get(x.id)!==x.body?n.push({row:x.row,message:"D\xF2ng ch\u1EE9ng t\u1EEB \u0111\xE3 c\xF3 trong h\u1EC7 th\u1ED1ng v\u1EDBi n\u1ED9i dung kh\xE1c."}):o++)}return{entries:i,payload:h,unchanged:o,issues:n}}async function Ao(t,e,n){let{rows:a}=u.object({rows:u.array(u.unknown()).min(1).max(1e3)}).parse(await e.json()),r=await ca(t,a);if(r.issues.length||!n)return{ok:!r.issues.length,inserted:r.issues.length?0:a.length-r.unchanged,unchanged:r.unchanged,issues:r.issues};let s=(await t.db.prepare(`WITH incoming AS (SELECT json_extract(value,'$.id') AS id,json_extract(value,'$.body') AS body FROM json_each(?))
    INSERT OR IGNORE INTO crm_records(kind,id,data,version)
    SELECT 'commerce_purchase',i.id,i.body,1 FROM incoming AS i WHERE ${t.grant.sql}
    AND NOT EXISTS (SELECT 1 FROM incoming AS v JOIN crm_records AS r ON r.kind='commerce_purchase' AND r.id=v.id WHERE r.data<>v.body)`).bind(r.payload,...t.grant.args).run()).meta.changes||0;if(!s){let i=await ca(t,a);if(i.issues.length)return{ok:!1,inserted:0,unchanged:i.unchanged,issues:i.issues};i.unchanged!==a.length&&ne(409,la)}return{ok:!0,inserted:s,unchanged:a.length-s,issues:[]}}async function Io(t,e){let{code:n,month:a,page:r}=u.object({code:Ft.optional(),month:u.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/).optional(),page:u.coerce.number().int().min(1).default(1)}).parse(Object.fromEntries(e.searchParams)),o=["kind='commerce_purchase'"],s=[];n&&(o.push("id>=? AND id<?"),s.push(n+"/",n+"0")),a&&(o.push("substr(json_extract(data,'$.date'),1,7)=?"),s.push(a));let i=" FROM crm_records WHERE "+o.join(" AND "),c=50,[d,l]=await t.batch([t.prepare("SELECT count(*) AS total"+i).bind(...s),t.prepare("SELECT data"+i+" ORDER BY json_extract(data,'$.date') DESC,id LIMIT ? OFFSET ?").bind(...s,c,(r-1)*c)]);return{rows:l.results.map(h=>{let g=JSON.parse(h.data);return{...g,parts:Number(g.parts||0)}}),total:d.results[0].total,page:r,pageSize:c}}async function Oo(t,e,n){await t.exists(e)||ne(404,"Kh\xF4ng t\xECm th\u1EA5y kh\xE1ch h\xE0ng.");let a=await t.assignedRep(e);t.session.role==="sale"&&t.session.rep!==a&&ne(404,"Kh\xF4ng t\xECm th\u1EA5y kh\xE1ch h\xE0ng."),t.session.role==="root"&&n.searchParams.get("workspace")==="sale"&&a!==n.searchParams.get("rep")&&ne(404,"Kh\xF4ng t\xECm th\u1EA5y kh\xE1ch h\xE0ng.");let r=Et(),o=t.session.role==="sale"||t.session.role==="root"&&n.searchParams.get("workspace")==="sale",s="SELECT data FROM crm_records WHERE kind='care' AND json_extract(data,'$.code')=? AND json_extract(data,'$.buyStatus') IN ('\u0110\xE3 mua','Ch\u01B0a mua')",i=[e];o&&(s+=" AND json_extract(data,'$.rep')=?",i.push(a||"")),s+=" ORDER BY json_extract(data,'$.at') DESC,id DESC LIMIT 1";let[c,d,l,h]=await Promise.all([t.db.prepare(`WITH filtered AS (SELECT id,data FROM crm_records WHERE kind='commerce_purchase' AND id>=? AND id<?),
      lines AS (SELECT id,substr(json_extract(data,'$.date'),1,7) AS month,json_extract(data,'$.sku') AS sku,
        json_extract(data,'$.product') AS product,json_extract(data,'$.date') AS date,
        CAST(COALESCE(json_extract(data,'$.liters'),0) AS REAL) AS liters,
        CAST(COALESCE(json_extract(data,'$.parts'),0) AS INTEGER) AS parts FROM filtered),
      ordered AS (SELECT *,ROW_NUMBER() OVER(PARTITION BY month,sku ORDER BY date DESC,id DESC) AS position FROM lines)
      SELECT month,sku,MAX(CASE WHEN position=1 THEN product END) AS product,MAX(date) AS date,
        ROUND(SUM(liters),6) AS liters, SUM(parts) AS parts FROM ordered GROUP BY month,sku ORDER BY month DESC,sku`).bind(e+"/",e+"0").all(),t.db.prepare(s).bind(...i).first(),t.db.prepare("SELECT data FROM crm_records WHERE kind='customer' AND id=?").bind(e).first(),hn(t.db,r,e)]),g=new Map,C=null;for(let T of c.results){let M=g.get(T.month)||{month:T.month,liters:0,parts:0,products:[]};M.liters=De(M.liters+T.liters),M.parts=(M.parts||0)+Number(T.parts||0),M.products.push({sku:T.sku,product:T.product,liters:T.liters,parts:Number(T.parts||0)}),g.set(T.month,M),(!C||T.date>C)&&(C=T.date)}let x=l&&JSON.parse(l.data),f=t.base.find(T=>String(T[0])===e),k=String(f?.[5]||"").split("/").reverse().join("-"),R=x?x.status:f?.[10],v=x?x.lastBuy:k,y=R==="\u0110\xE3 mua"&&zt.safeParse(v).success?String(v):null,O=[y,C].filter(T=>!!T).sort().at(-1)||null,P=d&&JSON.parse(d.data),B=P?{buyStatus:P.buyStatus,reasonId:P.reasonId||null,reasonLabel:P.reasonLabel||null,at:P.at}:null,z=Ne(h.map(T=>T.outstanding)),A=Ne(h.filter(T=>T.daysOverdue>0).map(T=>T.outstanding));return{code:e,lastPurchaseDate:O,lastImportedDate:C,legacyPurchaseDate:y,months:[...g.values()],debts:h,totalOutstanding:z,overdueOutstanding:A,asOf:r,latestOutcome:B}}function ga(t,e){let n=new Map;for(let a of t)a[0]&&n.set(String(a[0]),{name:String(a[1]||a[0]),rep:String(a[2]||""),target:typeof a[8]=="number"?a[8]:0});for(let a of e){let r=JSON.parse(a.data);n.set(a.id,{name:String(r.name||a.id),rep:String(r.rep||""),target:typeof r.target=="number"?r.target:0})}return n}async function $o(t,e){let{rep:n,month:a}=u.object({rep:u.string().trim().max(40).optional(),month:u.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/).optional()}).parse(Object.fromEntries(e.searchParams)),r=Et(),[o,s,i,c]=await Promise.all([t.db.prepare("SELECT id,data FROM crm_records WHERE kind='customer'").all(),t.db.prepare("SELECT data FROM crm_records WHERE kind='commerce_purchase'").all(),hn(t.db,r),t.db.prepare("SELECT id,data FROM crm_records WHERE kind='care' AND json_extract(data,'$.buyStatus')='Ch\u01B0a mua'").all()]),d=ga(t.base,o.results),l=n&&n!=="all"?n:"",h=p=>!l||d.get(p)?.rep===l,g=s.results.map(p=>JSON.parse(p.data)).filter(p=>h(p.code)),x=[...new Set(g.map(p=>String(p.date).slice(0,7)))].sort().reverse(),f=a||x[0]||r.slice(0,7),k=0,R=0,v=new Map;for(let p of g)if(String(p.date).startsWith(f)){let I=Number(p.liters||0),G=Number(p.parts||0);k=De(k+I),R+=G,v.set(p.code,De((v.get(p.code)||0)+I))}let y=v.size,O=[...v.values()].filter(p=>p>=18).length,P=i.filter(p=>h(p.code)&&p.outstanding>0),B=P.filter(p=>p.daysOverdue===0),z=P.filter(p=>p.daysOverdue>=1&&p.daysOverdue<=30),A=P.filter(p=>p.daysOverdue>30),T=new Map;for(let p of P){if(p.daysOverdue<=0)continue;let I=d.get(p.code),G=T.get(p.code)||{code:p.code,name:I?.name||p.code,rep:I?.rep||"",invoices:0,overdueAmount:[],maxDaysOverdue:0};G.invoices+=1,G.overdueAmount.push(p.outstanding),G.maxDaysOverdue=Math.max(G.maxDaysOverdue,p.daysOverdue),T.set(p.code,G)}let M=[...T.values()].map(p=>({code:p.code,name:p.name,rep:p.rep,invoices:p.invoices,overdueAmount:Ne(p.overdueAmount),sortAmount:p.overdueAmount.reduce((I,G)=>I+G,0),maxDaysOverdue:p.maxDaysOverdue})).sort((p,I)=>I.sortAmount-p.sortAmount||I.maxDaysOverdue-p.maxDaysOverdue).slice(0,5).map(({sortAmount:p,...I})=>I),H=new Map;for(let p of c.results){let I=JSON.parse(p.data);if(!h(I.code)||!I.reasonLabel)continue;let G=H.get(I.code);(!G||I.at>G.at||I.at===G.at&&p.id>G.id)&&H.set(I.code,{at:I.at,id:p.id,label:I.reasonLabel})}let Q=new Map;for(let p of H.values())Q.set(p.label,(Q.get(p.label)||0)+1);let W=[...Q.entries()].map(([p,I])=>({label:p,count:I})).sort((p,I)=>I.count-p.count||p.label.localeCompare(I.label,"vi"));return{asOf:r,month:f,availableMonths:x,monthlyLiters:k,monthlyParts:R,buyingCustomers:y,qualifiedGarages18L:O,invoiceCount:P.length,overdueInvoiceCount:z.length+A.length,totalOutstanding:Ne(P.map(p=>p.outstanding)),overdueOutstanding:Ne([...z,...A].map(p=>p.outstanding)),aging:{current:{count:B.length,amount:Ne(B.map(p=>p.outstanding))},overdue1To30:{count:z.length,amount:Ne(z.map(p=>p.outstanding))},overdueOver30:{count:A.length,amount:Ne(A.map(p=>p.outstanding))}},topOverdue:M,topReasons:W}}async function Lo(t,e){let{month:n,groupName:a}=u.object({month:u.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/),groupName:u.string().trim().min(1).max(180).default("\u0110\u1ED9i kinh doanh IDS")}).parse(await e.json()),[r,o,s,i]=await Promise.all([t.db.prepare("SELECT id,data,version FROM crm_records WHERE kind='customer'").all(),t.db.prepare("SELECT data FROM crm_records WHERE kind='commerce_purchase' AND substr(json_extract(data,'$.date'),1,7)=?").bind(n).all(),t.db.prepare("SELECT id,data,version FROM crm_records WHERE kind='pco' AND json_extract(data,'$.month')=?").bind(n).all(),t.db.prepare("SELECT DISTINCT json_extract(data,'$.rep') AS rep, json_extract(data,'$.fullName') AS fullName FROM crm_records WHERE kind IN ('role_named','role_grant') AND json_extract(data,'$.role')='sale'").all()]),c=ga(t.base,r.results),d=new Map(Object.entries(t.sales||{}));for(let v of i.results)v.rep&&v.fullName&&!d.has(v.rep)&&d.set(v.rep,v.fullName);let l=new Set([...d.keys()]);for(let v of c.values())v.rep&&l.add(v.rep);l.size||ne(400,"Ch\u01B0a c\xF3 danh m\u1EE5c kh\xE1ch h\xE0ng ho\u1EB7c m\xE3 Sale \u0111\u1EC3 t\u1ED5ng h\u1EE3p PCO.");let h=o.results.map(v=>JSON.parse(v.data)),g=new Map(s.results.map(v=>[v.id,JSON.parse(v.data)])),C=[],x=[];for(let v of[...l].sort()){let y=[...c.entries()].filter(([,I])=>I.rep===v),O=De(y.reduce((I,[,G])=>I+(G.target||0),0)),P=y.length,B=h.filter(I=>c.get(I.code)?.rep===v),z=new Map,A=0,T=0;for(let I of B){let G=Number(I.liters||0),gt=Number(I.parts||0);A=De(A+G),T+=gt,z.set(I.code,De((z.get(I.code)||0)+G))}let M=[...z.values()].filter(I=>I>=18).length,H=`${n}-${v}`,Q=g.get(H),W=T>0?T:typeof Q?.parts=="number"?Q.parts:0,p={month:n,name:d.get(v)?`${v} \xB7 ${d.get(v)}`:v,liters:O,garages:P,actual:A,points:M,parts:W,groupName:a,isGroupTotal:!1};x.push(p),C.push(t.db.prepare(`INSERT INTO crm_records(kind,id,data,version)
        SELECT 'pco',?,?,1 WHERE ${t.grant.sql}
        ON CONFLICT(kind,id) DO UPDATE SET data=excluded.data, version=crm_records.version+1`).bind(H,JSON.stringify(p),...t.grant.args))}let f={month:n,name:`T\u1ED5ng ${a}`,liters:De(x.reduce((v,y)=>v+y.liters,0)),garages:x.reduce((v,y)=>v+y.garages,0),actual:De(x.reduce((v,y)=>v+y.actual,0)),points:x.reduce((v,y)=>v+y.points,0),parts:x.reduce((v,y)=>v+y.parts,0),groupName:a,isGroupTotal:!0},k=`${n}-group`;C.push(t.db.prepare(`INSERT INTO crm_records(kind,id,data,version)
      SELECT 'pco',?,?,1 WHERE ${t.grant.sql}
      ON CONFLICT(kind,id) DO UPDATE SET data=excluded.data, version=crm_records.version+1`).bind(k,JSON.stringify(f),...t.grant.args)),await t.db.batch(C);let R=await t.db.prepare("SELECT kind,id,data,version FROM crm_records WHERE kind='pco' AND json_extract(data,'$.month')=?").bind(n).all();return{ok:!0,month:n,count:x.length,rows:R.results.map(v=>({...v,data:JSON.parse(v.data)}))}}async function fa(t,e,n,a,r=!0){let o=t.session.role==="root"||t.session.role==="saleadmin",s=o||t.session.role==="director"||t.session.role==="supervisor",i=(d,l=200)=>Response.json(d,{status:l,headers:{"cache-control":"private, no-store"}}),c=a.slice(14);if(e.method==="GET"&&c==="reasons"){let d=await ua(t.db);return i(o?{reasons:d,suggestions:Co(t.base,d)}:{reasons:d.filter(l=>l.active)})}if(e.method==="GET"&&c==="summary")return s||ne(403,"Ch\u1EE9c n\u0103ng t\u1ED5ng h\u1EE3p d\xE0nh cho c\u1EA5p qu\u1EA3n l\xFD v\xE0 \u0111i\u1EC1u h\xE0nh."),i(await $o(t,n));if(e.method==="GET"&&/^customer\/\d{10}$/.test(c))return i(await Oo(t,c.slice(9),n));if(o||ne(403,"Ch\u1EC9 Sale Admin v\xE0 Admin Root \u0111\u01B0\u1EE3c qu\u1EA3n l\xFD d\u1EEF li\u1EC7u mua h\xE0ng, c\xF4ng n\u1EE3 v\xE0 l\xFD do ch\u01B0a mua."),e.method==="GET"&&c==="purchases")return i(await Io(t.db,n));if(e.method==="GET"&&c==="debts"){let d=Et();return i({asOf:d,debts:await hn(t.db,d)})}if(e.method==="POST"){if(r||ne(403,"Phi\xEAn g\u1EEDi d\u1EEF li\u1EC7u kh\xF4ng h\u1EE3p l\u1EC7."),c==="reasons")return i(await Eo(t,e));if(c==="debts")return i(await _o(t,e));if(c==="pco/sync")return i(await Lo(t,e));if(c==="debts/preview"||c==="debts/import"){let d=c==="debts/import",l=await ia(t,e,d);return i(l,!l.ok&&d?409:200)}if(c==="purchases/preview"||c==="purchases/import"){let d=c==="purchases/import",l=await Ao(t,e,d);return i(l,!l.ok&&d?409:200)}}return ne(404,"Kh\xF4ng t\xECm th\u1EA5y ch\u1EE9c n\u0103ng.")}var ba=`const commerceAdmin = (() => {
  const apiBase = '/api/commerce/';
  const money = new Intl.NumberFormat('vi-VN', {maximumFractionDigits: 0});
  const volume = new Intl.NumberFormat('vi-VN', {maximumFractionDigits: 6});
  const descriptions = {
    purchases: 'Tra c\u1EE9u t\u1EEBng d\xF2ng h\xF3a \u0111\u01A1n theo kh\xE1ch h\xE0ng, th\xE1ng mua, s\u1EA3n l\u01B0\u1EE3ng l\xEDt v\xE0 ph\u1EE5 t\xF9ng.',
    debts: 'Theo d\xF5i s\u1ED1 ti\u1EC1n c\xF2n n\u1EE3, h\u1EA1n thanh to\xE1n, tu\u1ED5i n\u1EE3 v\xE0 ghi ch\xFA c\u1EE7a t\u1EEBng h\xF3a \u0111\u01A1n.',
    reasons: 'Qu\u1EA3n l\xFD danh s\xE1ch l\xFD do \u0111\u1EC3 Sale ch\u1ECDn khi ghi nh\u1EADn kh\xE1ch ch\u01B0a mua.'
  };
  const title = {purchases: 'L\u1ECBch s\u1EED mua h\xE0ng', debts: 'C\xF4ng n\u1EE3 kh\xE1ch h\xE0ng', reasons: 'Danh m\u1EE5c l\xFD do ch\u01B0a mua'};

  function request(route, data) {
    return api(apiBase + route, data === undefined ? {} : {
      method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(data)
    });
  }
  function blockLoading(node) {
    node.setAttribute('aria-busy', 'true');
    node.innerHTML = '<p class="hint">\u0110ang t\u1EA3i d\u1EEF li\u1EC7u\u2026</p>';
  }
  function blockError(node, error, retry) {
    node.removeAttribute('aria-busy');
    node.innerHTML = '<div class="cm-message" role="alert">'+safe(error.message)+' <button type="button">Th\u1EED l\u1EA1i</button></div>';
    node.querySelector('button').onclick = retry;
  }
  function table(headers, cells, caption) {
    return '<div class="scroll cm-table" tabindex="0" role="region" aria-label="'+safe(caption)+'"><table class="table"><caption class="cm-caption">'+safe(caption)+'</caption><thead><tr>'+
      headers.map(h=>'<th scope="col">'+safe(h)+'</th>').join('')+'</tr></thead><tbody>'+
      cells.map(row=>'<tr>'+row.map(value=>'<td>'+value+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
  }
  function choiceList() {
    return '<datalist id="cmChoices">'+customerRecords().map(r=>opt(r.id,r.data.name)).join('')+'</datalist>';
  }
  function customerCell(code) {
    return '<strong>'+safe(nameOf(code))+'</strong><small>'+safe(code)+'</small>';
  }
  function pageControls(node, page, total, size, move) {
    if (total <= size) return;
    const pages = Math.ceil(total/size);
    node.insertAdjacentHTML('beforeend','<div class="pager"><span>Trang '+page+' / '+pages+'</span><div><button type="button" class="cm-prev">Tr\u01B0\u1EDBc</button><button type="button" class="cm-next">Sau</button></div></div>');
    const prev = node.querySelector('.cm-prev'), next = node.querySelector('.cm-next');
    prev.disabled = page <= 1; next.disabled = page >= pages;
    prev.onclick = () => move(page-1); next.onclick = () => move(page+1);
  }
  function issueList(issues) {
    if (!issues?.length) return '';
    return '<div class="cm-issues" role="alert"><strong>C\u1EA7n ki\u1EC3m tra '+issues.length+' m\u1EE5c</strong><ul>'+
      issues.map(x=>'<li>'+(Number(x.row)>0?'D\xF2ng '+safe(x.row)+' \xB7 ':'')+safe(x.message)+'</li>').join('')+'</ul></div>';
  }
  function csvDownload(filename, headerRow, rows) {
    const esc = v => '"' + String(v ?? '').replace(/"/g, '""') + '"';
    const content = '\\uFEFF' + [headerRow, ...rows].map(r => r.map(esc).join(',')).join('\\r\\n');
    const blob = new Blob([content], {type: 'text/csv;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = filename;
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  function mount(tab) {
    $('admin').innerHTML = '<div class="bar"><div><p class="eyebrow">'+safe(roleNames[workspaceRole])+'</p><h1>'+title[tab]+'</h1><p class="sub">'+descriptions[tab]+'</p></div></div>'+
      tabs(Object.entries(labels),tab,'admin')+'<section class="box cm-panel" id="cmPanel"></section>';
    const node = $('cmPanel');
    if (tab==='purchases') showPurchases(node);
    if (tab==='debts') showDebts(node);
    if (tab==='reasons') showReasons(node);
  }
  function showPurchases(node) {
    node.innerHTML = '<div class="tools"><h2>D\xF2ng h\xF3a \u0111\u01A1n</h2><div class="actions">'+templateLink('purchases')+'<button type="button" class="act" id="cmUpload">Nh\u1EADp file Excel</button></div></div>'+
      '<form class="cm-controls"><label>M\xE3 kh\xE1ch h\xE0ng<input name="code" type="text" list="cmChoices" inputmode="numeric" pattern="[0-9]{10}" maxlength="10" placeholder="T\u1EA5t c\u1EA3 kh\xE1ch h\xE0ng"></label>'+
      '<label>Th\xE1ng mua<input type="month" name="month"></label><button type="submit">L\u1ECDc</button><button type="button" id="cmReset">X\xF3a b\u1ED9 l\u1ECDc</button>'+choiceList()+'</form>'+
      '<div class="cm-results" aria-live="polite"></div>';
    const form = node.querySelector('form'), output = node.querySelector('.cm-results');
    let page = 1, code = '', filterMonth = '', load = 0;
    async function refresh() {
      const token = ++load, query = new URLSearchParams({page});
      if(code) query.set('code',code);
      if(filterMonth) query.set('month',filterMonth);
      blockLoading(output);
      try {
        const data = await request('purchases?'+query);
        if(!node.isConnected || token!==load)return;
        output.removeAttribute('aria-busy');
        const lines = data.rows.map(r=>[
          safe(vnDate(r.date)),
          customerCell(r.code),
          safe(r.invoice),
          safe(r.line),
          '<strong>'+safe(r.product)+'</strong><small>'+safe(r.sku)+'</small>',
          safe(volume.format(r.liters)),
          safe(r.parts ? money.format(r.parts) : '\u2014')
        ]);
        output.innerHTML = data.total ? '<p class="cm-count">'+safe(data.total)+' d\xF2ng h\xF3a \u0111\u01A1n ph\xF9 h\u1EE3p</p>'+table(['Ng\xE0y mua','Kh\xE1ch h\xE0ng','S\u1ED1 h\xF3a \u0111\u01A1n','D\xF2ng','S\u1EA3n ph\u1EA9m / SKU','S\u1ED1 l\xEDt','Ph\u1EE5 t\xF9ng (chi\u1EBFc)'],lines,'L\u1ECBch s\u1EED mua h\xE0ng') :
          noRows(code||filterMonth?'Kh\xF4ng c\xF3 giao d\u1ECBch ph\xF9 h\u1EE3p v\u1EDBi b\u1ED9 l\u1ECDc.':'Ch\u01B0a c\xF3 giao d\u1ECBch mua h\xE0ng. Ch\u1ECDn \u201CNh\u1EADp file Excel\u201D \u0111\u1EC3 th\xEAm l\u1ECBch s\u1EED h\xF3a \u0111\u01A1n.');
        pageControls(output,data.page,data.total,data.pageSize,newPage=>{page=newPage;refresh()});
      } catch(error) { if(token===load&&node.isConnected)blockError(output,error,refresh); }
    }
    form.onsubmit = event=>{event.preventDefault();code=form.elements.code.value.trim();filterMonth=form.elements.month.value;page=1;refresh()};
    node.querySelector('#cmReset').onclick = ()=>{form.reset();code='';filterMonth='';page=1;refresh()};
    node.querySelector('#cmUpload').onclick = ()=>openImport('purchases',()=>{page=1;refresh()});
    refresh();
  }
  const imports = {
    purchases: {
      template:'/templates/mua-hang.xlsx', filename:'IDS_Mau_lich_su_mua_hang.xlsx', label:'mua h\xE0ng',
      heading:'Nh\u1EADp l\u1ECBch s\u1EED mua h\xE0ng t\u1EEB Excel',
      hint:'M\u1ED7i d\xF2ng l\xE0 m\u1ED9t s\u1EA3n ph\u1EA9m tr\xEAn h\xF3a \u0111\u01A1n c\u1EE7a m\xE3 kh\xE1ch \u0111\xE3 c\xF3 trong CRM. H\u1ED7 tr\u1EE3 c\u1EA3 S\u1ED1 l\xEDt v\xE0 c\u1ED9t t\xF9y ch\u1ECDn Ph\u1EE5 t\xF9ng (chi\u1EBFc).',
      headers:['D\xF2ng Excel','M\xE3 kh\xE1ch','H\xF3a \u0111\u01A1n / d\xF2ng','Ng\xE0y mua','S\u1EA3n ph\u1EA9m / SKU','S\u1ED1 l\xEDt','Ph\u1EE5 t\xF9ng'],
      read:file=>window.IDSCommerceExcel.readPurchases(file),
      cells:(r, rowNumber)=>[safe(rowNumber),safe(r.code),safe(r.invoice)+' / '+safe(r.line),safe(vnDate(r.date)),
        safe(r.product)+'<small>'+safe(r.sku)+'</small>',safe(volume.format(r.liters)),safe(r.parts ? money.format(r.parts) : '0')]
    },
    debts: {
      template:'/templates/cong-no.xlsx', filename:'IDS_Mau_cong_no.xlsx', label:'c\xF4ng n\u1EE3',
      heading:'Nh\u1EADp c\xF4ng n\u1EE3 t\u1EEB Excel',
      hint:'M\u1ED7i d\xF2ng l\xE0 s\u1ED1 d\u01B0 hi\u1EC7n t\u1EA1i c\u1EE7a m\u1ED9t h\xF3a \u0111\u01A1n. S\u1ED1 ti\u1EC1n v\xE0 h\u1EA1n thanh to\xE1n trong file s\u1EBD c\u1EADp nh\u1EADt h\xF3a \u0111\u01A1n \u0111\xE3 c\xF3. \u0110\u1EC3 tr\u1ED1ng ghi ch\xFA \u0111\u1EC3 gi\u1EEF n\u1ED9i dung hi\u1EC7n t\u1EA1i. S\u1ED1 d\u01B0 0 \u0111\u1ED3ng s\u1EBD t\u1EA5t to\xE1n h\xF3a \u0111\u01A1n.',
      headers:['D\xF2ng Excel','X\u1EED l\xFD','M\xE3 kh\xE1ch','S\u1ED1 h\xF3a \u0111\u01A1n','C\xF2n n\u1EE3 (\u0111)','\u0110\u1EBFn h\u1EA1n','Ghi ch\xFA'],
      read:file=>window.IDSCommerceExcel.readDebts(file),
      cells:(r, rowNumber, detail)=>{
        const prior=detail.previous;
        const actionText={insert:'Th\xEAm m\u1EDBi',update:'C\u1EADp nh\u1EADt',unchanged:'\u0110\xE3 c\xF3'};
        return [safe(rowNumber),safe(actionText[detail.action]),safe(r.code),safe(r.invoice),
          compared(r.outstanding,prior?.outstanding,value=>money.format(value)),
          compared(r.dueDate,prior?.dueDate,vnDate),
          compared(r.note||prior?.note||'',prior?.note,value=>value||'Tr\u1ED1ng')];
      }
    }
  };
  function compared(current, previous, format) {
    const oldValue=previous!==undefined && previous!==current
      ? '<small>Tr\u01B0\u1EDBc \u0111\xE2y '+safe(format(previous))+'</small>' : '';
    return safe(format(current))+oldValue;
  }
  function templateLink(kind) {
    const spec=imports[kind];
    const href = typeof window.idsApiUrl === 'function' ? window.idsApiUrl(spec.template) : spec.template;
    return '<a class="cm-template" href="'+safe(href)+'" target="_top" download="'+spec.filename+'">T\u1EA3i m\u1EABu Excel '+spec.label+'</a>';
  }
  function previewCounts(kind, rows, result) {
    return '<p><b>'+safe(rows)+'</b> d\xF2ng trong t\u1EC7p \xB7 <b>'+safe(result.inserted)+'</b> d\xF2ng m\u1EDBi'+
      (kind==='debts'?' \xB7 <b>'+safe(result.updated)+'</b> c\u1EADp nh\u1EADt':'')+
      ' \xB7 <b>'+safe(result.unchanged)+'</b> d\xF2ng \u0111\xE3 c\xF3.</p>';
  }
  function openImport(kind, afterSave) {
    const spec=imports[kind];
    const form=editorShell(spec.heading,
      '<div class="wide"><p class="hint">'+spec.hint+' M\u1ED7i file nh\u1EADp t\u1ED1i \u0111a 1.000 d\xF2ng v\xE0 12 MB.</p>'+templateLink(kind)+'</div>'+
      '<label class="wide">File Excel (.xlsx)<input type="file" id="cmWorkbook" accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" required></label>'+
      '<div id="cmPreview" class="wide cm-preview" aria-live="polite"></div>', 'X\xE1c nh\u1EADn nh\u1EADp');
    const chooser=form.querySelector('#cmWorkbook'), preview=form.querySelector('#cmPreview'), submit=form.querySelector('#submitRecord');
    let ready=null, revision=0;
    submit.disabled=true;
    async function checkFile(){
      const file=chooser.files[0], token=++revision;
      ready=null;submit.disabled=true;formError('');preview.textContent='';
      if(!file)return;
      preview.textContent='\u0110ang \u0111\u1ECDc v\xE0 \u0111\u1ED1i chi\u1EBFu t\u1EC7p\u2026';
      try {
        const parsed=await spec.read(file);
        if(!form.isConnected||token!==revision)return;
        if(parsed.issues.length){preview.innerHTML=issueList(parsed.issues);return}
        if(!parsed.rows.length){preview.textContent='T\u1EC7p ch\u01B0a c\xF3 d\xF2ng d\u1EEF li\u1EC7u.';return}
        const result=await request(kind+'/preview',{rows:parsed.rows});
        if(!form.isConnected||token!==revision)return;
        if(!result.ok){preview.innerHTML=issueList(result.issues)||'<p>Ch\u01B0a th\u1EC3 nh\u1EADp t\u1EC7p n\xE0y.</p>';return}
        const counts=previewCounts(kind,parsed.rows.length,result), previewSize=8;
        function showPage(page){
          const first=(page-1)*previewSize;
          const cells=parsed.rows.slice(first,first+previewSize).map((r,i)=>spec.cells(r,parsed.rowNumbers[first+i],result.details?.[first+i]));
          preview.innerHTML=counts+table(spec.headers,cells,'Ki\u1EC3m tra d\u1EEF li\u1EC7u tr\u01B0\u1EDBc khi nh\u1EADp');
          pageControls(preview,page,parsed.rows.length,previewSize,showPage);
        }
        showPage(1);
        if(!result.inserted&&!result.updated){
          preview.insertAdjacentHTML('beforeend','<p class="hint">C\xE1c d\xF2ng trong t\u1EC7p \u0111\xE3 c\xF3 \u0111\u1EE7 trong h\u1EC7 th\u1ED1ng.</p>');
          return;
        }
        ready=kind==='debts'?{rows:parsed.rows,versions:result.versions}:{rows:parsed.rows};
        submit.disabled=false;
      }catch(error){if(form.isConnected&&token===revision){preview.replaceChildren();formError(error.message)}}
    }
    chooser.onchange=checkFile;
    form.onsubmit=async event=>{
      event.preventDefault();
      if(!ready||form.dataset.sending)return;
      form.dataset.sending='yes';submit.disabled=true;chooser.disabled=true;formError('');
      try{
        const result=await request(kind+'/import',ready);
        if(!result.ok){preview.innerHTML=issueList(result.issues);ready=null;return}
        if(form.isConnected)$('editor').close();
        afterSave();
        syncMessage(kind==='debts'
          ? '\u0110\xE3 nh\u1EADp c\xF4ng n\u1EE3. Th\xEAm '+result.inserted+' h\xF3a \u0111\u01A1n, c\u1EADp nh\u1EADt '+result.updated+' h\xF3a \u0111\u01A1n. C\xF3 '+result.unchanged+' d\xF2ng tr\xF9ng d\u1EEF li\u1EC7u.'
          : '\u0110\xE3 nh\u1EADp '+result.inserted+' d\xF2ng mua h\xE0ng. \u0110\xE3 c\xF3 trong h\u1EC7 th\u1ED1ng '+result.unchanged+' d\xF2ng.');
      }catch(error){
        if(!form.isConnected)return;
        if(error.status===409){
          ready=null;
          preview.innerHTML=issueList(error.result?.issues)||'<p>D\u1EEF li\u1EC7u v\u1EEBa thay \u0111\u1ED5i.</p>';
          preview.insertAdjacentHTML('beforeend','<button type="button" id="cmRecheck">\u0110\u1ED1i chi\u1EBFu l\u1EA1i file</button>');
          preview.querySelector('#cmRecheck').onclick=checkFile;
          formError('H\xE3y \u0111\u1ED1i chi\u1EBFu l\u1EA1i v\xE0 ki\u1EC3m tra c\xE1c thay \u0111\u1ED5i tr\u01B0\u1EDBc khi x\xE1c nh\u1EADn.');
        } else formError(error.message);
      }finally{delete form.dataset.sending;chooser.disabled=false;submit.disabled=!ready;}
    };
  }
  function showReasons(node) {
    node.innerHTML='<div class="tools"><h2>Danh m\u1EE5c l\xFD do</h2><button type="button" class="act" id="cmAddReason">Th\xEAm l\xFD do</button></div>'+
      '<div class="cm-results" aria-live="polite"></div>';
    const output=node.querySelector('.cm-results');
    let items=[],suggestions=[],ticket=0;
    async function refresh(){
      const token=++ticket;blockLoading(output);
      try{
        const data=await request('reasons');
        if(token!==ticket||!node.isConnected)return;
        items=data.reasons;suggestions=data.suggestions||[];output.removeAttribute('aria-busy');
        output.innerHTML=items.length?table(['L\xFD do ch\u01B0a mua','Tr\u1EA1ng th\xE1i',''],items.map((r,i)=>[safe(r.label),r.active?'\u0110ang s\u1EED d\u1EE5ng':'Ng\u1EEBng s\u1EED d\u1EE5ng',
          '<button type="button" data-reason-index="'+i+'" aria-label="Ch\u1EC9nh s\u1EEDa l\xFD do '+safe(r.label)+'">Ch\u1EC9nh s\u1EEDa</button>']),'L\xFD do cho Sale ch\u1ECDn'):noRows('Ch\u01B0a c\xF3 l\xFD do ch\u01B0a mua. Th\xEAm l\xFD do \u0111\u1EA7u ti\xEAn \u0111\u1EC3 Sale c\xF3 th\u1EC3 ch\u1ECDn.');
        if(suggestions.length){
          output.insertAdjacentHTML('beforeend','<section class="cm-suggestions"><h3>G\u1EE3i \xFD t\u1EEB h\u1ED3 s\u01A1 CRM</h3><p class="hint">Ch\u1ECDn l\xFD do mu\u1ED1n th\xEAm v\xE0o danh s\xE1ch cho Sale.</p><div class="actions">'+
            suggestions.map((label,i)=>'<button type="button" data-add-suggestion="'+i+'" aria-label="Th\xEAm l\xFD do '+safe(label)+'">'+safe(label)+'</button>').join('')+
            '</div><p class="form-error" role="alert" id="cmSuggestionError"></p></section>');
        }
      }catch(error){if(token===ticket&&node.isConnected)blockError(output,error,refresh)}
    }
    function edit(row){
      const form=editorShell(row?'Ch\u1EC9nh s\u1EEDa l\xFD do ch\u01B0a mua':'Th\xEAm l\xFD do ch\u01B0a mua',
        input('label','T\xEAn l\xFD do',row?.label||'','text','required maxlength="160"')+
        selectField('active','Tr\u1EA1ng th\xE1i',[['true','\u0110ang s\u1EED d\u1EE5ng'],['false','Ng\u1EEBng s\u1EED d\u1EE5ng']],String(row?.active??true))+
        '<p class="wide hint">Sale ch\u1EC9 ch\u1ECDn \u0111\u01B0\u1EE3c l\xFD do \u0111ang s\u1EED d\u1EE5ng. Nh\u1EADt k\xFD \u0111\xE3 ghi gi\u1EEF t\xEAn l\xFD do t\u1EA1i th\u1EDDi \u0111i\u1EC3m li\xEAn h\u1EC7.</p>');
      form.onsubmit=event=>{
        event.preventDefault();
        const label=form.elements.label.value.trim();
        if(!label){formError('Nh\u1EADp t\xEAn l\xFD do ch\u01B0a mua.');return}
        saveDialog(form,'reasons',{...(row?{id:row.id}:{}),label,active:form.elements.active.value==='true',version:row?.version||0},refresh,'\u0110\xE3 l\u01B0u l\xFD do ch\u01B0a mua.');
      };
    }
    output.onclick=async e=>{
      const editButton=e.target.closest('[data-reason-index]');
      if(editButton){edit(items[Number(editButton.dataset.reasonIndex)]);return}
      const add=e.target.closest('[data-add-suggestion]');
      if(!add||add.disabled)return;
      const label=suggestions[Number(add.dataset.addSuggestion)];
      add.disabled=true;
      try{
        await request('reasons',{label,active:true,version:0});
        if(!node.isConnected)return;
        await refresh();syncMessage('\u0110\xE3 th\xEAm l\xFD do \u201C'+label+'\u201D cho Sale ch\u1ECDn.');
      }catch(error){
        if(!add.isConnected)return;
        add.disabled=false;
        if(error.status===409){await refresh();syncMessage('Danh m\u1EE5c v\u1EEBa thay \u0111\u1ED5i. \u0110\xE3 t\u1EA3i l\u1EA1i danh s\xE1ch l\xFD do.');}
        else output.querySelector('#cmSuggestionError').textContent=error.message;
      }
    };
    node.querySelector('#cmAddReason').onclick=()=>edit(null);refresh();
  }
  function showDebts(node) {
    node.innerHTML='<div class="tools"><h2>C\xF4ng n\u1EE3 theo h\xF3a \u0111\u01A1n</h2><div class="actions">'+templateLink('debts')+'<button type="button" id="cmExportDebt">Xu\u1EA5t CSV</button><button type="button" id="cmAddDebt">Th\xEAm c\xF4ng n\u1EE3</button><button type="button" class="act" id="cmDebtUpload">Nh\u1EADp c\xF4ng n\u1EE3 t\u1EEB Excel</button></div></div>'+
      '<div class="cm-controls"><label>T\xECm kh\xE1ch ho\u1EB7c h\xF3a \u0111\u01A1n<input type="search" id="cmDebtQuery" placeholder="M\xE3 kh\xE1ch, t\xEAn ho\u1EB7c s\u1ED1 h\xF3a \u0111\u01A1n"></label><label>Tr\u1EA1ng th\xE1i<select id="cmDebtState">'+selection([['','T\u1EA5t c\u1EA3'],'C\xF2n h\u1EA1n','Qu\xE1 h\u1EA1n','\u0110\xE3 t\u1EA5t to\xE1n'],'')+'</select></label></div>'+
      '<div class="cm-results" aria-live="polite"></div>';
    const output=node.querySelector('.cm-results'), query=node.querySelector('#cmDebtQuery'), status=node.querySelector('#cmDebtState');
    let debts=[],asOf='',page=1,loaded=false,ticket=0;
    function currentFiltered(){
      return debts.filter(d=>(!status.value||status.value===d.status)&&matches([d.code,nameOf(d.code),d.invoice,d.note].join(' '),query.value));
    }
    function render(){
      if(!loaded)return;
      const filtered=currentFiltered();
      const size=15;page=Math.max(1,Math.min(page,Math.ceil(filtered.length/size)));
      const first=(page-1)*size;
      const cells=filtered.slice(first,first+size).map((d,i)=>[customerCell(d.code),safe(d.invoice),safe(money.format(d.outstanding)),safe(vnDate(d.dueDate)),
        '<span class="cm-status '+(d.status==='Qu\xE1 h\u1EA1n'?'cm-late':'')+'">'+safe(d.status)+'</span>',
        safe(d.daysOverdue),safe(d.note||'\u2014'),'<button type="button" data-debt-position="'+(first+i)+'">C\u1EADp nh\u1EADt</button>']);
      output.innerHTML='<p class="cm-count">'+filtered.length+' h\xF3a \u0111\u01A1n \xB7 T\xEDnh \u0111\u1EBFn '+safe(vnDate(asOf))+'</p>'+
        (filtered.length?table(['Kh\xE1ch h\xE0ng','S\u1ED1 h\xF3a \u0111\u01A1n','C\xF2n n\u1EE3 (\u0111)','H\u1EA1n thanh to\xE1n','Tr\u1EA1ng th\xE1i','Ng\xE0y qu\xE1 h\u1EA1n','Ghi ch\xFA',''],cells,'Danh s\xE1ch c\xF4ng n\u1EE3'):
        noRows(debts.length?'Kh\xF4ng c\xF3 kho\u1EA3n c\xF4ng n\u1EE3 ph\xF9 h\u1EE3p v\u1EDBi b\u1ED9 l\u1ECDc.':'Ch\u01B0a c\xF3 d\u1EEF li\u1EC7u c\xF4ng n\u1EE3. Nh\u1EADp file Excel ho\u1EB7c th\xEAm c\xF4ng n\u1EE3 theo t\u1EEBng h\xF3a \u0111\u01A1n.'));
      pageControls(output,page,filtered.length,size,newPage=>{page=newPage;render()});
      output.querySelectorAll('[data-debt-position]').forEach(button=>button.onclick=()=>edit(filtered[Number(button.dataset.debtPosition)]));
    }
    async function refresh(){
      const token=++ticket;loaded=false;blockLoading(output);
      try{
        const data=await request('debts');
        if(token!==ticket||!node.isConnected)return;
        debts=data.debts;asOf=data.asOf;loaded=true;output.removeAttribute('aria-busy'); render();
      }catch(error){if(token===ticket&&node.isConnected)blockError(output,error,refresh)}
    }
    function edit(row){
      const form=editorShell(row?'C\u1EADp nh\u1EADt c\xF4ng n\u1EE3':'Th\xEAm c\xF4ng n\u1EE3 theo h\xF3a \u0111\u01A1n',customerPicker(row?.code||'',!!row)+
        input('invoice','S\u1ED1 h\xF3a \u0111\u01A1n / ch\u1EE9ng t\u1EEB',row?.invoice||'','text','required maxlength="100"'+(row?' readonly':''))+
        input('dueDate','H\u1EA1n thanh to\xE1n',row?.dueDate||'','date','required')+
        input('outstanding','S\u1ED1 ti\u1EC1n c\xF2n n\u1EE3 (\u0111)',row?.outstanding??'','number','required min="0" step="1"')+
        area('note','Ghi ch\xFA c\xF4ng n\u1EE3',row?.note||'')+
        '<p class="wide hint">Nh\u1EADp s\u1ED1 d\u01B0 c\xF2n ph\u1EA3i thu. Khi kh\xE1ch \u0111\xE3 thanh to\xE1n h\u1EBFt, c\u1EADp nh\u1EADt s\u1ED1 d\u01B0 v\u1EC1 0 \u0111\u1ED3ng.</p>');
      form.onsubmit=event=>{
        event.preventDefault();
        const fields=Object.fromEntries(new FormData(form));
        const body={code:fields.code.trim(),invoice:fields.invoice.trim(),dueDate:fields.dueDate,outstanding:Number(fields.outstanding),note:fields.note.trim(),version:row?.version||0};
        if(!body.invoice){formError('Nh\u1EADp s\u1ED1 h\xF3a \u0111\u01A1n ho\u1EB7c s\u1ED1 ch\u1EE9ng t\u1EEB.');return}
        saveDialog(form,'debts',body,refresh,'\u0110\xE3 c\u1EADp nh\u1EADt c\xF4ng n\u1EE3.');
      };
    }
    node.querySelector('#cmExportDebt').onclick=()=>{
      const rows=currentFiltered();
      if(!rows.length){syncMessage('Ch\u01B0a c\xF3 h\xF3a \u0111\u01A1n c\xF4ng n\u1EE3 \u0111\u1EC3 xu\u1EA5t.');return}
      csvDownload(
        'IDS_cong_no_'+(asOf||'hien_tai')+'.csv',
        ['M\xE3 kh\xE1ch h\xE0ng','T\xEAn kh\xE1ch h\xE0ng','S\u1ED1 h\xF3a \u0111\u01A1n','H\u1EA1n thanh to\xE1n','S\u1ED1 ti\u1EC1n c\xF2n n\u1EE3 (VND)','Tr\u1EA1ng th\xE1i','Ng\xE0y qu\xE1 h\u1EA1n','Ghi ch\xFA'],
        rows.map(d=>[d.code,nameOf(d.code),d.invoice,d.dueDate,d.outstanding,d.status,d.daysOverdue,d.note||''])
      );
    };
    node.querySelector('#cmAddDebt').onclick=()=>edit(null);
    node.querySelector('#cmDebtUpload').onclick=()=>openImport('debts',()=>{page=1;refresh()});
    query.oninput=status.onchange=()=>{page=1;render()};refresh();
  }
  async function saveDialog(form, path, data, refresh, message){
    if(form.dataset.sending)return;
    const button=form.querySelector('#submitRecord');
    form.dataset.sending='yes';button.disabled=true;formError('');
    try{
      await request(path,data);$('editor').close();refresh();syncMessage(message);
    }catch(error){
      formError(error.message);
      if(error.status===409){
        const reload=document.createElement('button');reload.type='button';reload.textContent='T\u1EA3i l\u1EA1i danh s\xE1ch';
        reload.onclick=()=>{$('editor').close();refresh()};
        $('formError').append(' ',reload);
      }
    }finally{delete form.dataset.sending;button.disabled=false}
  }
  function outcomeFields(data, creating) {
    const choices = [['', creating?'Ch\u1ECDn k\u1EBFt qu\u1EA3':'Ch\u01B0a ghi nh\u1EADn'], '\u0110\xE3 mua', 'Ch\u01B0a mua'];
    return selectField('buyStatus','K\u1EBFt qu\u1EA3 mua h\xE0ng trong l\u1EA7n ch\u0103m s\xF3c',choices,data.buyStatus||'',creating||data.buyStatus?'required':'')+
      '<div id="cmCareReason" hidden>'+selectField('reasonId','L\xFD do ch\u01B0a mua', [['','Ch\u1ECDn l\xFD do']], '', 'disabled')+
      '<p id="cmReasonNotice" role="status" class="hint"></p><button type="button" id="cmRetryReason">T\u1EA3i l\u1EA1i l\xFD do</button></div>';
  }
  function bindOutcome(form, data) {
    const status=form.elements.buyStatus, reason=form.elements.reasonId;
    const container=form.querySelector('#cmCareReason'), notice=form.querySelector('#cmReasonNotice');
    let ticket=0;
    async function update(){
      const token=++ticket;
      const needsReason=status.value==='Ch\u01B0a mua';
      container.hidden=!needsReason;reason.disabled=!needsReason;reason.required=needsReason;
      if(!needsReason)return;
      const previous=reason.value||data.reasonId||'';
      reason.replaceChildren(new Option('Ch\u1ECDn l\xFD do ch\u01B0a mua',''));notice.textContent='\u0110ang t\u1EA3i danh m\u1EE5c l\xFD do\u2026';
      if(data.reasonId)reason.add(new Option(data.reasonLabel||'L\xFD do \u0111\xE3 ghi nh\u1EADn',data.reasonId));
      if(data.reasonId===previous)reason.value=previous;
      try{
        const {reasons}=await request('reasons');
        if(token!==ticket||!form.isConnected)return;
        const active=reasons.filter(r=>r.active&&r.id!==data.reasonId);
        for(const r of active)reason.add(new Option(r.label,r.id));
        if([...reason.options].some(o=>o.value===previous))reason.value=previous;
        notice.textContent=reason.options.length>1?'':'Danh m\u1EE5c ch\u01B0a c\xF3 l\xFD do \u0111ang s\u1EED d\u1EE5ng. H\xE3y th\xEAm l\xFD do trong m\u1EE5c L\xFD do ch\u01B0a mua.';
      }catch(error){if(token===ticket&&form.isConnected)notice.textContent=error.message}
    }
    status.onchange=update;form.querySelector('#cmRetryReason').onclick=update;update();
  }
  return {mount,outcomeFields,bindOutcome,csvDownload};
})();
`;var ya=`/* Read the specific OOXML fields needed by the CRM without uploading the workbook. */
window.IDSCommerceExcel = (() => {
  const maxFileBytes = 12 * 1024 * 1024;
  const maxPartBytes = 16 * 1024 * 1024;
  const maxReadBytes = 40 * 1024 * 1024;
  const fields = {
    code: ['M\xE3 kh\xE1ch h\xE0ng', 'M\xE3 kh\xE1ch', 'M\xE3 KH', 'code'],
    invoice: ['S\u1ED1 h\xF3a \u0111\u01A1n', 'M\xE3 h\xF3a \u0111\u01A1n', 'S\u1ED1 H\u0110', 'S\u1ED1 ch\u1EE9ng t\u1EEB', 'invoice'],
    line: ['D\xF2ng h\xF3a \u0111\u01A1n', 'S\u1ED1 d\xF2ng h\xF3a \u0111\u01A1n', 'STT d\xF2ng', 'line'],
    date: ['Ng\xE0y mua', 'Ng\xE0y h\xF3a \u0111\u01A1n', 'Ng\xE0y mua h\xE0ng', 'date'],
    sku: ['M\xE3 s\u1EA3n ph\u1EA9m', 'SKU', 'M\xE3 h\xE0ng'],
    product: ['T\xEAn s\u1EA3n ph\u1EA9m', 'T\xEAn h\xE0ng', 'S\u1EA3n ph\u1EA9m', 'product'],
    liters: ['S\u1ED1 l\xEDt', 'S\u1EA3n l\u01B0\u1EE3ng l\xEDt', 'Th\u1EC3 t\xEDch l\xEDt', 'liters'],
    parts: ['Ph\u1EE5 t\xF9ng (chi\u1EBFc)', 'Ph\u1EE5 t\xF9ng', 'S\u1ED1 chi\u1EBFc', 'SL ph\u1EE5 t\xF9ng', 'parts'],
    dueDate: ['H\u1EA1n thanh to\xE1n', 'Ng\xE0y \u0111\u1EBFn h\u1EA1n', 'H\u1EA1n thanh to\xE1n h\xF3a \u0111\u01A1n', 'dueDate'],
    outstanding: ['S\u1ED1 ti\u1EC1n c\xF2n n\u1EE3', 'S\u1ED1 ti\u1EC1n c\xF2n n\u1EE3 (VND)', 'S\u1ED1 ti\u1EC1n c\xF2n n\u1EE3 (\u0111)', 'S\u1ED1 d\u01B0 c\xF4ng n\u1EE3', 'D\u01B0 n\u1EE3', 'C\xF2n ph\u1EA3i thu', 'outstanding'],
    note: ['Ghi ch\xFA', 'Ghi ch\xFA c\xF4ng n\u1EE3', 'Di\u1EC5n gi\u1EA3i', 'note']
  };
  const optionalKeys = new Set(['note', 'parts']);
  const specifications = {
    purchases: { sheet: 'Mua h\xE0ng', keys: ['code', 'invoice', 'line', 'date', 'sku', 'product', 'liters', 'parts'] },
    debts: { sheet: 'C\xF4ng n\u1EE3', keys: ['code', 'invoice', 'dueDate', 'outstanding', 'note'] }
  };
  const normalize = value => String(value).normalize('NFD').replace(/[\\u0300-\\u036f]/g, '').replace(/\u0111/gi, 'd').toLowerCase().replace(/[^a-z0-9]/g, '');
  const byTag = (parent, name) => Array.from(parent.getElementsByTagNameNS('*', name));
  const fail = message => { throw new Error(message); };

  function zipParts(bytes) {
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    const u16 = p => view.getUint16(p, true);
    const u32 = p => view.getUint32(p, true);
    let end = bytes.length - 22;
    const minEnd = Math.max(0, end - 65535);
    while (end >= minEnd && (u32(end) !== 0x06054b50 || end + 22 + u16(end + 20) !== bytes.length)) end--;
    if (end < minEnd || u16(end + 4) || u16(end + 6) || u16(end + 8) !== u16(end + 10)) fail('T\u1EC7p ch\u01B0a \u0111\xFAng \u0111\u1ECBnh d\u1EA1ng .xlsx. H\xE3y l\u01B0u l\u1EA1i b\u1EB1ng Excel.');
    const count = u16(end + 10), central = u32(end + 16);
    if (!count || count > 1200 || central + u32(end + 12) !== end) fail('C\u1EA5u tr\xFAc t\u1EC7p Excel kh\xF4ng \u0111\u01B0\u1EE3c h\u1ED7 tr\u1EE3.');
    const entries = new Map();
    const decoder = new TextDecoder();
    let pos = central, readBudget = 0;
    for (let i = 0; i < count; i++) {
      if (pos + 46 > end || u32(pos) !== 0x02014b50) fail('Danh m\u1EE5c t\u1EC7p Excel kh\xF4ng h\u1EE3p l\u1EC7.');
      const flags = u16(pos + 8), method = u16(pos + 10), packed = u32(pos + 20), size = u32(pos + 24);
      const nameLen = u16(pos + 28), next = pos + 46 + nameLen + u16(pos + 30) + u16(pos + 32), offset = u32(pos + 42);
      if (next > end || offset + 30 > central || u32(offset) !== 0x04034b50) fail('T\u1EC7p Excel b\u1ECB h\u1ECFng.');
      const name = decoder.decode(bytes.subarray(pos + 46, pos + 46 + nameLen));
      const start = offset + 30 + u16(offset + 26) + u16(offset + 28);
      if (entries.has(name) || start + packed > central) fail('Th\xE0nh ph\u1EA7n b\xEAn trong t\u1EC7p Excel kh\xF4ng h\u1EE3p l\u1EC7.');
      entries.set(name, { flags, method, packed, size, start }); pos = next;
    }
    return async name => {
      const entry = entries.get(name);
      if (!entry) fail('T\u1EC7p Excel thi\u1EBFu th\xE0nh ph\u1EA7n d\u1EEF li\u1EC7u c\u1EA7n \u0111\u1ECDc.');
      const { flags, method, packed, size, start } = entry;
      if (flags & 1) fail('H\xE3y b\u1ECF m\u1EADt kh\u1EA9u b\u1EA3o v\u1EC7 t\u1EC7p Excel tr\u01B0\u1EDBc khi nh\u1EADp.');
      readBudget += size;
      if (size > maxPartBytes || readBudget > maxReadBytes) fail('T\u1EC7p c\xF3 qu\xE1 nhi\u1EC1u d\u1EEF li\u1EC7u. H\xE3y t\xE1ch th\xE0nh c\xE1c t\u1EC7p nh\u1ECF h\u01A1n.');
      const input = bytes.subarray(start, start + packed);
      let content;
      if (method === 0) {
        if (packed !== size) fail('K\xEDch th\u01B0\u1EDBc th\xE0nh ph\u1EA7n Excel kh\xF4ng \u0111\xFAng.');
        content = input;
      } else if (method === 8) {
        let stream;
        try { stream = new DecompressionStream('deflate-raw'); }
        catch { fail('Tr\xECnh duy\u1EC7t ch\u01B0a h\u1ED7 tr\u1EE3 \u0111\u1ECDc .xlsx. H\xE3y m\u1EDF CRM b\u1EB1ng Safari, Chrome ho\u1EB7c Edge phi\xEAn b\u1EA3n m\u1EDBi.'); }
        const reader = new Blob([input]).stream().pipeThrough(stream).getReader();
        content = new Uint8Array(size);
        let index = 0;
        try {
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            if (index + value.byteLength > size) { await reader.cancel(); fail('K\xEDch th\u01B0\u1EDBc d\u1EEF li\u1EC7u Excel kh\xF4ng kh\u1EDBp.'); }
            content.set(value, index); index += value.byteLength;
          }
        } finally { reader.releaseLock(); }
        if (index !== size) fail('D\u1EEF li\u1EC7u Excel b\u1ECB thi\u1EBFu.');
      } else fail('Ki\u1EC3u n\xE9n trong t\u1EC7p Excel kh\xF4ng \u0111\u01B0\u1EE3c h\u1ED7 tr\u1EE3.');
      const xml = decoder.decode(content);
      if (/<!DOCTYPE|<!ENTITY/i.test(xml)) fail('N\u1ED9i dung XML trong t\u1EC7p Excel kh\xF4ng h\u1EE3p l\u1EC7.');
      const doc = new DOMParser().parseFromString(xml, 'application/xml');
      if (doc.getElementsByTagName('parsererror').length) fail('Kh\xF4ng \u0111\u1ECDc \u0111\u01B0\u1EE3c n\u1ED9i dung XML c\u1EE7a t\u1EC7p Excel.');
      return doc;
    };
  }

  function relationshipPath(base, target) {
    if (!target || /[\\\\?#]|^[a-z][a-z\\d+.-]*:/i.test(target)) fail('\u0110\u01B0\u1EDDng d\u1EABn n\u1ED9i b\u1ED9 c\u1EE7a t\u1EC7p Excel kh\xF4ng h\u1EE3p l\u1EC7.');
    const parts = target.startsWith('/') ? [] : base.split('/').slice(0, -1);
    for (const piece of target.split('/')) {
      if (!piece || piece === '.') continue;
      if (piece === '..') { if (!parts.length) fail('\u0110\u01B0\u1EDDng d\u1EABn trang t\xEDnh kh\xF4ng h\u1EE3p l\u1EC7.'); parts.pop(); }
      else parts.push(piece);
    }
    return parts.join('/');
  }
  function relation(doc, ending) {
    return byTag(doc, 'Relationship').find(el => el.getAttribute('Type')?.endsWith('/' + ending) && el.getAttribute('TargetMode') !== 'External');
  }
  function stringValue(el) {
    return byTag(el, 't').filter(t => t.parentNode.localName !== 'rPh').map(t => t.textContent).join('');
  }
  function cellValue(cell, strings) {
    const type = cell.getAttribute('t') || 'n';
    const raw = byTag(cell, 'v')[0]?.textContent ?? '';
    if (type === 'e') return { issue: '\xF4 \u0111ang ch\u1EE9a l\u1ED7i Excel' };
    if (byTag(cell, 'f').length && raw === '') return { issue: 'c\xF4ng th\u1EE9c ch\u01B0a c\xF3 k\u1EBFt qu\u1EA3 \u0111\xE3 l\u01B0u. H\xE3y t\xEDnh l\u1EA1i r\u1ED3i l\u01B0u t\u1EC7p, ho\u1EB7c d\xE1n gi\xE1 tr\u1ECB' };
    if (type === 'inlineStr') return { value: stringValue(cell).trim() };
    if (type === 's') {
      if (!/^\\d+$/.test(raw) || !Object.hasOwn(strings, raw)) return { issue: 'chu\u1ED7i v\u0103n b\u1EA3n Excel kh\xF4ng h\u1EE3p l\u1EC7' };
      return { value: strings[raw].trim() };
    }
    if (type === 'n' && raw !== '') return { value: raw, numeric: true, style: Number(cell.getAttribute('s') || 0) };
    if (type === 'b') return { issue: '\xF4 c\u1EA7n gi\xE1 tr\u1ECB v\u0103n b\u1EA3n ho\u1EB7c s\u1ED1' };
    return { value: raw.trim() };
  }
  function getColumn(reference) {
    const letters = reference?.match(/^([A-Z]{1,3})[1-9]\\d*$/i)?.[1];
    if (!letters) return null;
    let n = 0;
    for (const ch of letters.toUpperCase()) n = n * 26 + ch.charCodeAt(0) - 64;
    return n;
  }
  function dateValue(value, epoch1904) {
    if (value.numeric) {
      const serial = Math.floor(Number(value.value));
      if (!Number.isFinite(serial) || serial < (epoch1904 ? 0 : 1) || serial > 2958465 || (!epoch1904 && serial === 60)) fail('ng\xE0y Excel kh\xF4ng h\u1EE3p l\u1EC7');
      const base = epoch1904 ? Date.UTC(1904, 0, 1) : Date.UTC(1899, 11, 31);
      const days = !epoch1904 && serial > 60 ? serial - 1 : serial;
      const iso = new Date(base + days * 86400000).toISOString().split('T')[0];
      if (iso.length !== 10) fail('ng\xE0y Excel n\u1EB1m ngo\xE0i ph\u1EA1m vi s\u1EED d\u1EE5ng');
      return iso;
    }
    const raw = value.value;
    const vn = raw.match(/^(\\d{1,2})[/-](\\d{1,2})[/-](\\d{4})$/);
    const iso = vn ? [vn[3], vn[2].padStart(2, '0'), vn[1].padStart(2, '0')].join('-') : raw.replace(/T\\d{2}:\\d{2}:\\d{2}(?:\\.\\d+)?(?:Z|[+-]\\d{2}:\\d{2})?$/, '');
    const d = new Date(iso + 'T00:00:00Z');
    if (!/^\\d{4}-\\d{2}-\\d{2}$/.test(iso) || !Number.isFinite(+d) || d.toISOString().slice(0, 10) !== iso) fail('nh\u1EADp ng\xE0y theo dd/mm/yyyy ho\u1EB7c yyyy-mm-dd');
    return iso;
  }
  function quantity(cell, key) {
    let raw = cell.value;
    if (!cell.numeric) {
      if (/^[1-9]\\d{0,2}[.,]\\d{3}$/.test(raw)) fail('d\u1EA5u ph\xE2n c\xE1ch c\xF3 th\u1EC3 l\xE0 d\u1EA5u ngh\xECn ho\u1EB7c th\u1EADp ph\xE2n. H\xE3y nh\u1EADp l\u1EA1i b\u1EB1ng \xF4 ki\u1EC3u S\u1ED1 trong Excel');
      if (/^\\d{1,3}(?:\\.\\d{3})+(?:,\\d+)?$/.test(raw) && !/^0\\./.test(raw)) raw = raw.replaceAll('.', '').replace(',', '.');
      else if (/^\\d{1,3}(?:,\\d{3})+(?:\\.\\d+)?$/.test(raw) && !/^0,/.test(raw)) raw = raw.replaceAll(',', '');
      else if (/^\\d+(?:,\\d+)?$/.test(raw)) raw = raw.replace(',', '.');
      else if (!/^\\d+\\.\\d+$/.test(raw)) fail('nh\u1EADp s\u1ED1 d\u01B0\u01A1ng ho\u1EB7c s\u1ED1 0, d\xF9ng \xF4 ki\u1EC3u S\u1ED1 trong Excel');
    }
    const number = Number(raw);
    if (!Number.isFinite(number) || number < 0) fail('gi\xE1 tr\u1ECB s\u1ED1 kh\xF4ng h\u1EE3p l\u1EC7');
    if (key === 'outstanding') {
      const parts = raw.match(/^\\+?(\\d+)(?:\\.(\\d*))?(?:e([+-]?\\d+))?$/i);
      if (!parts || !Number.isSafeInteger(number)) fail('nh\u1EADp s\u1ED1 nguy\xEAn VND t\u1EEB 0 \u0111\u1EBFn 9.007.199.254.740.991');
      const digits = parts[1] + (parts[2] || '');
      const integerDigits = Math.max(0, parts[1].length + Number(parts[3] || 0));
      if (/[1-9]/.test(digits.slice(integerDigits))) fail('s\u1ED1 ti\u1EC1n VND ph\u1EA3i l\xE0 s\u1ED1 nguy\xEAn');
    }
    if (key === 'line' && (!Number.isSafeInteger(number) || number < 1 || number > 10000000)) fail('s\u1ED1 d\xF2ng h\xF3a \u0111\u01A1n ph\u1EA3i l\xE0 s\u1ED1 nguy\xEAn t\u1EEB 1 \u0111\u1EBFn 10 tri\u1EC7u');
    if (key === 'parts' && (!Number.isSafeInteger(number) || number < 0 || number > 10000000)) fail('s\u1ED1 chi\u1EBFc ph\u1EE5 t\xF9ng ph\u1EA3i l\xE0 s\u1ED1 nguy\xEAn t\u1EEB 0 \u0111\u1EBFn 10 tri\u1EC7u');
    if (key === 'liters' && (number < 0 || number > 1e9 || Number(number.toFixed(6)) !== number)) fail('s\u1ED1 l\xEDt ph\u1EA3i t\u1EEB 0 tr\u1EDF l\xEAn, t\u1ED1i \u0111a 1 t\u1EF7 l\xEDt v\xE0 6 ch\u1EEF s\u1ED1 th\u1EADp ph\xE2n');
    return number;
  }
  function typed(key, cell, formats, epoch1904, hasPartsColumn) {
    if (cell?.issue) fail(cell.issue);
    if (!cell || cell.value === '') {
      if (key === 'note') return '';
      if (key === 'parts') return 0;
      if (key === 'liters' && hasPartsColumn) return 0;
      fail('ch\u01B0a \u0111i\u1EC1n');
    }
    if (key === 'date' || key === 'dueDate') return dateValue(cell, epoch1904);
    if (['liters', 'line', 'outstanding', 'parts'].includes(key)) return quantity(cell, key);
    if (cell.numeric && ['invoice', 'sku', 'code'].includes(key)) {
      const n = Number(cell.value);
      if (!Number.isSafeInteger(n) || n < 0 || String(n).length > 15) fail('h\xE3y \u0111\u1ECBnh d\u1EA1ng \xF4 l\xE0 V\u0103n b\u1EA3n v\xE0 nh\u1EADp l\u1EA1i m\xE3 ch\xEDnh x\xE1c');
      const mask = formats[cell.style] || '';
      return String(n).padStart(/^0{2,32}$/.test(mask) ? mask.length : 0, '0');
    }
    return cell.value;
  }
  function worksheetRows(doc, strings) {
    const data = byTag(doc, 'sheetData')[0];
    if (!data) return [];
    let prev = 0;
    return byTag(data, 'row').map(row => {
      const index = Number(row.getAttribute('r')) || prev + 1; prev = index;
      const cells = new Map();
      let col = 0;
      for (const cell of byTag(row, 'c')) {
        col = getColumn(cell.getAttribute('r')) || col + 1;
        const value = cellValue(cell, strings);
        if (value.issue || value.value !== '') cells.set(col, value);
      }
      return { index, cells };
    }).filter(row => row.cells.size);
  }
  function matchHeader(row, keys) {
    const mapping = new Map();
    for (const [col, cell] of row.cells) {
      const text = normalize(cell.value || '');
      const key = keys.find(k => fields[k].some(h => normalize(h) === text));
      if (key) {
        if (mapping.has(key)) return null;
        mapping.set(key, col);
      }
    }
    return keys.every(k => optionalKeys.has(k) || mapping.has(k)) ? mapping : null;
  }
  async function readFile(file, spec) {
    if (!file || !/\\.xlsx$/i.test(file.name || '')) fail('Ch\u1ECDn t\u1EC7p Excel c\xF3 \u0111u\xF4i .xlsx.');
    if (!file.size || file.size > maxFileBytes) fail('T\u1EC7p .xlsx ph\u1EA3i c\xF3 d\u1EEF li\u1EC7u v\xE0 dung l\u01B0\u1EE3ng t\u1ED1i \u0111a 12 MB.');
    const parts = zipParts(new Uint8Array(await file.arrayBuffer()));
    const rootRels = await parts('_rels/.rels');
    const bookPath = relationshipPath('', relation(rootRels, 'officeDocument')?.getAttribute('Target'));
    const book = await parts(bookPath);
    const relPath = bookPath.replace(/([^/]+)$/, '_rels/$1.rels');
    const rels = await parts(relPath);
    const shared = relation(rels, 'sharedStrings'), styles = relation(rels, 'styles');
    const strings = shared ? byTag(await parts(relationshipPath(bookPath, shared.getAttribute('Target'))), 'si').map(stringValue) : [];
    const formats = [];
    if (styles) {
      const doc = await parts(relationshipPath(bookPath, styles.getAttribute('Target')));
      const fmts = new Map(byTag(doc, 'numFmt').map(el => [el.getAttribute('numFmtId'), el.getAttribute('formatCode')]));
      const xfs = byTag(doc, 'cellXfs')[0];
      if (xfs) for (const el of byTag(xfs, 'xf')) formats.push(fmts.get(el.getAttribute('numFmtId')) || '');
    }
    const is1904 = ['1', 'true'].includes(byTag(book, 'workbookPr')[0]?.getAttribute('date1904'));
    const available = new Map(byTag(rels, 'Relationship').filter(r => r.getAttribute('Type')?.endsWith('/worksheet') && r.getAttribute('TargetMode') !== 'External').map(r => [r.getAttribute('Id'), r.getAttribute('Target')]));
    const sheets = byTag(book, 'sheet').filter(s => !['hidden', 'veryHidden'].includes(s.getAttribute('state')));
    sheets.sort((a, b) => Number(normalize(b.getAttribute('name')) === normalize(spec.sheet)) - Number(normalize(a.getAttribute('name')) === normalize(spec.sheet)));
    for (const sheet of sheets) {
      const rid = Array.from(sheet.attributes).find(a => a.localName === 'id')?.value;
      if (!available.has(rid)) continue;
      const entries = worksheetRows(await parts(relationshipPath(bookPath, available.get(rid))), strings);
      let mapping, header = -1;
      for (let i = 0; i < Math.min(entries.length, 30); i++) {
        mapping = matchHeader(entries[i], spec.keys);
        if (mapping) { header = i; break; }
      }
      if (header < 0) continue;
      const hasPartsColumn = mapping.has('parts');
      const rows = [], rowNumbers = [], issues = [];
      const data = entries.slice(header + 1);
      if (data.length > 1000) fail('M\u1ED7i l\u1EA7n nh\u1EADp t\u1ED1i \u0111a 1.000 d\xF2ng. H\xE3y t\xE1ch t\u1EC7p tr\u01B0\u1EDBc khi nh\u1EADp.');
      for (const { index, cells } of data) {
        const record = { rowNumber: index };
        let valid = true;
        for (const key of spec.keys) {
          const col = mapping.get(key);
          try { record[key] = typed(key, col ? cells.get(col) : undefined, formats, is1904, hasPartsColumn); }
          catch (error) { issues.push({ row: index, message: fields[key][0] + ' \u2014 ' + error.message }); valid = false; }
        }
        if (valid && spec === specifications.purchases && record.liters <= 0 && (record.parts || 0) <= 0) {
          issues.push({ row: index, message: 'S\u1ED1 l\xEDt / Ph\u1EE5 t\xF9ng (chi\u1EBFc) \u2014 c\u1EA7n nh\u1EADp S\u1ED1 l\xEDt > 0 ho\u1EB7c Ph\u1EE5 t\xF9ng (chi\u1EBFc) > 0' });
          valid = false;
        }
        if (valid) { rows.push(record); rowNumbers.push(index); }
      }
      return { rows, rowNumbers, issues, sheet: sheet.getAttribute('name') };
    }
    const requiredCols = spec.keys.filter(k => !optionalKeys.has(k)).map(k => fields[k][0]).join(', ');
    fail('Kh\xF4ng t\xECm th\u1EA5y d\xF2ng ti\xEAu \u0111\u1EC1 ph\xF9 h\u1EE3p. H\xE3y d\xF9ng t\u1EC7p m\u1EABu ho\u1EB7c \u0111\u1EB7t \u0111\xFAng t\xEAn c\xE1c c\u1ED9t: ' + requiredCols + '.');
  }
  async function read(file, spec) {
    try { return await readFile(file, spec); }
    catch (error) {
      if (error instanceof RangeError || error instanceof TypeError || error instanceof DOMException) fail('T\u1EC7p Excel b\u1ECB h\u1ECFng ho\u1EB7c kh\xF4ng \u0111\u1ECDc \u0111\u01B0\u1EE3c. H\xE3y m\u1EDF v\xE0 l\u01B0u l\u1EA1i d\u01B0\u1EDBi d\u1EA1ng .xlsx.');
      throw error;
    }
  }
  return {
    readPurchases: file => read(file, specifications.purchases),
    readDebts: file => read(file, specifications.debts)
  };
})();
`;var qt=["http:","","schemas.openxmlformats.org"].join("/"),Bt=`${qt}/spreadsheetml/2006/main`,_t=`${qt}/officeDocument/2006/relationships`,va=`${qt}/package/2006/relationships`,Po=`${qt}/package/2006/content-types`;function dt(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function gn(t){let e=t,n="";for(;e>0;){let a=(e-1)%26;n=String.fromCharCode(65+a)+n,e=Math.floor((e-1)/26)}return n}var Mo=(()=>{let t=new Uint32Array(256);for(let e=0;e<256;e++){let n=e;for(let a=0;a<8;a++)n=n&1?3988292384^n>>>1:n>>>1;t[e]=n>>>0}return t})();function jo(t){let e=4294967295;for(let n=0;n<t.length;n++)e=Mo[(e^t[n])&255]^e>>>8;return(e^4294967295)>>>0}function Fo(t){let e="";for(let n=0;n<t.length;n++)e+=String.fromCharCode(t[n]);return btoa(e)}function Ho(t){let e=new TextEncoder,n=[],a=[],r=0;for(let[l,h]of t){let g=e.encode(l),C=e.encode(h),x=jo(C),f=C.length,k=new Uint8Array(30+g.length+f),R=new DataView(k.buffer);R.setUint32(0,67324752,!0),R.setUint16(4,20,!0),R.setUint16(6,2048,!0),R.setUint16(8,0,!0),R.setUint16(10,0,!0),R.setUint16(12,22825,!0),R.setUint32(14,x,!0),R.setUint32(18,f,!0),R.setUint32(22,f,!0),R.setUint16(26,g.length,!0),R.setUint16(28,0,!0),k.set(g,30),k.set(C,30+g.length),n.push(k);let v=new Uint8Array(46+g.length),y=new DataView(v.buffer);y.setUint32(0,33639248,!0),y.setUint16(4,20,!0),y.setUint16(6,20,!0),y.setUint16(8,2048,!0),y.setUint16(10,0,!0),y.setUint16(12,0,!0),y.setUint16(14,22825,!0),y.setUint32(16,x,!0),y.setUint32(20,f,!0),y.setUint32(24,f,!0),y.setUint16(28,g.length,!0),y.setUint32(42,r,!0),v.set(g,46),a.push(v),r+=k.length}let o=a.reduce((l,h)=>l+h.length,0),s=new Uint8Array(22),i=new DataView(s.buffer);i.setUint32(0,101010256,!0),i.setUint16(8,t.length,!0),i.setUint16(10,t.length,!0),i.setUint32(12,o,!0),i.setUint32(16,r,!0);let c=new Uint8Array(r+o+22),d=0;for(let l of[...n,...a,s])c.set(l,d),d+=l.length;return Fo(c)}var zo=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="${Bt}">
  <numFmts count="3">
    <numFmt numFmtId="164" formatCode="yyyy-mm-dd"/>
    <numFmt numFmtId="165" formatCode="#,##0.##"/>
    <numFmt numFmtId="166" formatCode="#,##0"/>
  </numFmts>
  <fonts count="4">
    <font><sz val="11"/><color rgb="FF1C2420"/><name val="Calibri"/></font>
    <font><b/><sz val="14"/><color rgb="FF1F4D3A"/><name val="Calibri"/></font>
    <font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font>
    <font><i/><sz val="10"/><color rgb="FF4F5D55"/><name val="Calibri"/></font>
  </fonts>
  <fills count="4">
    <fill><patternFill patternType="none"/></fill>
    <fill><patternFill patternType="gray125"/></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FF1F4D3A"/><bgColor indexed="64"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFF3F7F4"/><bgColor indexed="64"/></patternFill></fill>
  </fills>
  <borders count="2">
    <border><left/><right/><top/><bottom/><diagonal/></border>
    <border>
      <left style="thin"><color rgb="FFD0DDD5"/></left>
      <right style="thin"><color rgb="FFD0DDD5"/></right>
      <top style="thin"><color rgb="FFD0DDD5"/></top>
      <bottom style="thin"><color rgb="FFD0DDD5"/></bottom>
      <diagonal/>
    </border>
  </borders>
  <cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>
  <cellXfs count="9">
    <xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>
    <xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/>
    <xf numFmtId="0" fontId="3" fillId="0" borderId="0" xfId="0" applyFont="1"/>
    <xf numFmtId="0" fontId="2" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment vertical="center" wrapText="1"/></xf>
    <xf numFmtId="49" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1"/>
    <xf numFmtId="164" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1"/>
    <xf numFmtId="165" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1"/>
    <xf numFmtId="166" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1"/>
    <xf numFmtId="0" fontId="0" fillId="3" borderId="1" xfId="0" applyFill="1" applyBorder="1" applyAlignment="1"><alignment wrapText="1"/></xf>
  </cellXfs>
  <cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>
</styleSheet>`;function wa(t){let e=['<col min="1" max="1" width="3" customWidth="1"/>',...t.columns.map((g,C)=>`<col min="${C+2}" max="${C+2}" width="${g.width}" customWidth="1"/>`)].join(""),n=t.columns.map((g,C)=>`<c r="${gn(C+2)}6" s="3" t="inlineStr"><is><t>${dt(g.header)}</t></is></c>`).join(""),a=[];for(let g=7;g<=56;g++){let C=t.columns.map((x,f)=>`<c r="${gn(f+2)}${g}" s="${x.style}"/>`).join("");a.push(`<row r="${g}" ht="20" customHeight="1">${C}</row>`)}let r=gn(t.columns.length+1),o=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="${Bt}">
  <dimension ref="B2:${r}56"/>
  <sheetViews><sheetView workbookViewId="0"><pane ySplit="6" topLeftCell="A7" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>
  <sheetFormatPr defaultRowHeight="18"/>
  <cols>${e}</cols>
  <sheetData>
    <row r="2" ht="24" customHeight="1"><c r="B2" s="1" t="inlineStr"><is><t>${dt(t.title)}</t></is></c></row>
    <row r="4" ht="20" customHeight="1"><c r="B4" s="2" t="inlineStr"><is><t>${dt(t.subtitle)}</t></is></c></row>
    <row r="6" ht="26" customHeight="1">${n}</row>
    ${a.join("")}
  </sheetData>
</worksheet>`,s=t.guide.map(([g,C],x)=>{let f=x+4;return`<row r="${f}" ht="22" customHeight="1"><c r="B${f}" s="8" t="inlineStr"><is><t>${dt(g)}</t></is></c><c r="C${f}" s="4" t="inlineStr"><is><t>${dt(C)}</t></is></c></row>`}).join(""),i=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="${Bt}">
  <dimension ref="B2:C${t.guide.length+3}"/>
  <sheetViews><sheetView workbookViewId="0"/></sheetViews>
  <sheetFormatPr defaultRowHeight="18"/>
  <cols><col min="1" max="1" width="3" customWidth="1"/><col min="2" max="2" width="26" customWidth="1"/><col min="3" max="3" width="68" customWidth="1"/></cols>
  <sheetData>
    <row r="2" ht="24" customHeight="1"><c r="B2" s="1" t="inlineStr"><is><t>H\u01B0\u1EDBng d\u1EABn nh\u1EADp li\u1EC7u Excel IDS CRM</t></is></c></row>
    ${s}
  </sheetData>
</worksheet>`,c=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="${Bt}" xmlns:r="${_t}">
  <sheets>
    <sheet name="${dt(t.sheetName)}" sheetId="1" r:id="rId1"/>
    <sheet name="H\u01B0\u1EDBng d\u1EABn" sheetId="2" r:id="rId2"/>
  </sheets>
</workbook>`,d=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="${va}">
  <Relationship Id="rId1" Type="${_t}/worksheet" Target="worksheets/sheet1.xml"/>
  <Relationship Id="rId2" Type="${_t}/worksheet" Target="worksheets/sheet2.xml"/>
  <Relationship Id="rId3" Type="${_t}/styles" Target="styles.xml"/>
</Relationships>`,l=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="${va}">
  <Relationship Id="rId1" Type="${_t}/officeDocument" Target="xl/workbook.xml"/>
</Relationships>`,h=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="${Po}">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>
  <Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
  <Override PartName="/xl/worksheets/sheet2.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
  <Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>
</Types>`;return Ho([["[Content_Types].xml",h],["_rels/.rels",l],["xl/workbook.xml",c],["xl/_rels/workbook.xml.rels",d],["xl/styles.xml",zo],["xl/worksheets/sheet1.xml",o],["xl/worksheets/sheet2.xml",i]])}var xa=wa({sheetName:"Mua h\xE0ng",title:"IDS CRM \u2014 Bi\u1EC3u m\u1EABu nh\u1EADp l\u1ECBch s\u1EED mua h\xE0ng (D\u1EA7u nh\u1EDDn & Ph\u1EE5 t\xF9ng)",subtitle:"\u0110i\u1EC1n d\u1EEF li\u1EC7u t\u1EEB d\xF2ng 7 tr\u1EDF \u0111i. C\u1ED9t M\xE3 kh\xE1ch h\xE0ng \u0111\xE3 \u0111\u1ECBnh d\u1EA1ng V\u0103n b\u1EA3n (@) \u0111\u1EC3 gi\u1EEF s\u1ED1 0 \u1EDF \u0111\u1EA7u.",columns:[{header:"M\xE3 kh\xE1ch h\xE0ng",width:18,style:4},{header:"S\u1ED1 h\xF3a \u0111\u01A1n",width:16,style:4},{header:"D\xF2ng h\xF3a \u0111\u01A1n",width:14,style:7},{header:"Ng\xE0y mua",width:15,style:5},{header:"M\xE3 s\u1EA3n ph\u1EA9m",width:18,style:4},{header:"T\xEAn s\u1EA3n ph\u1EA9m",width:30,style:4},{header:"S\u1ED1 l\xEDt",width:14,style:6},{header:"Ph\u1EE5 t\xF9ng (chi\u1EBFc)",width:18,style:7}],guide:[["M\xE3 kh\xE1ch h\xE0ng","10 ch\u1EEF s\u1ED1 (v\xED d\u1EE5: 0100260001). Gi\u1EEF nguy\xEAn s\u1ED1 0 \u1EDF \u0111\u1EA7u."],["S\u1ED1 h\xF3a \u0111\u01A1n","M\xE3 ho\u1EB7c s\u1ED1 ch\u1EE9ng t\u1EEB h\xF3a \u0111\u01A1n (v\xED d\u1EE5: HD-202612-01)."],["D\xF2ng h\xF3a \u0111\u01A1n","S\u1ED1 th\u1EE9 t\u1EF1 d\xF2ng h\xE0ng trong h\xF3a \u0111\u01A1n (1, 2, 3\u2026)."],["Ng\xE0y mua","\u0110\u1ECBnh d\u1EA1ng YYYY-MM-DD ho\u1EB7c ng\xE0y Excel h\u1EE3p l\u1EC7."],["M\xE3 s\u1EA3n ph\u1EA9m","M\xE3 SKU s\u1EA3n ph\u1EA9m d\u1EA7u nh\u1EDDn ho\u1EB7c ph\u1EE5 t\xF9ng."],["T\xEAn s\u1EA3n ph\u1EA9m","T\xEAn th\u01B0\u01A1ng m\u1EA1i s\u1EA3n ph\u1EA9m."],["S\u1ED1 l\xEDt","S\u1EA3n l\u01B0\u1EE3ng d\u1EA7u nh\u1EDDn (L). Ghi 0 n\u1EBFu d\xF2ng h\xE0ng l\xE0 ph\u1EE5 t\xF9ng."],["Ph\u1EE5 t\xF9ng (chi\u1EBFc)","T\xF9y ch\u1ECDn: s\u1ED1 l\u01B0\u1EE3ng ph\u1EE5 t\xF9ng (chi\u1EBFc) \u0111\u1EC3 c\u1ED9ng v\xE0o ch\u1EC9 ti\xEAu PCO."]]}),ka=wa({sheetName:"C\xF4ng n\u1EE3",title:"IDS CRM \u2014 Bi\u1EC3u m\u1EABu c\u1EADp nh\u1EADt c\xF4ng n\u1EE3 ph\u1EA3i thu theo h\xF3a \u0111\u01A1n",subtitle:"M\u1ED7i d\xF2ng ghi s\u1ED1 d\u01B0 c\xF2n ph\u1EA3i thu hi\u1EC7n t\u1EA1i c\u1EE7a h\xF3a \u0111\u01A1n (ghi 0 n\u1EBFu kh\xE1ch \u0111\xE3 t\u1EA5t to\xE1n).",columns:[{header:"M\xE3 kh\xE1ch h\xE0ng",width:18,style:4},{header:"S\u1ED1 h\xF3a \u0111\u01A1n",width:18,style:4},{header:"H\u1EA1n thanh to\xE1n",width:16,style:5},{header:"S\u1ED1 ti\u1EC1n c\xF2n n\u1EE3 (VND)",width:22,style:7},{header:"Ghi ch\xFA",width:34,style:4}],guide:[["M\xE3 kh\xE1ch h\xE0ng","10 ch\u1EEF s\u1ED1 \u0111\xE3 c\xF3 trong danh m\u1EE5c kh\xE1ch h\xE0ng CRM."],["S\u1ED1 h\xF3a \u0111\u01A1n","S\u1ED1 h\xF3a \u0111\u01A1n ho\u1EB7c ch\u1EE9ng t\u1EEB c\xF4ng n\u1EE3 c\u1EA7n c\u1EADp nh\u1EADt."],["H\u1EA1n thanh to\xE1n","Ng\xE0y \u0111\u1EBFn h\u1EA1n thanh to\xE1n (YYYY-MM-DD ho\u1EB7c ng\xE0y Excel)."],["S\u1ED1 ti\u1EC1n c\xF2n n\u1EE3 (VND)","S\u1ED1 d\u01B0 n\u1EE3 hi\u1EC7n t\u1EA1i (VND). Nh\u1EADp 0 khi h\xF3a \u0111\u01A1n \u0111\xE3 thu \u0111\u1EE7."],["Ghi ch\xFA","T\xF9y ch\u1ECDn: \u0111\u1EC3 tr\u1ED1ng khi nh\u1EADp h\xE0ng lo\u1EA1t s\u1EBD gi\u1EEF nguy\xEAn ghi ch\xFA c\u0169 tr\xEAn h\u1EC7 th\u1ED1ng."]]});var Sa=`function reportedPurchaseOutcomes(rows) {
 const latest = new Map();
 for (const row of rows) {
  if (row.kind !== 'care' || !row.data.buyStatus) continue;
  const {code, at} = row.data;
  const previous = latest.get(code);
  if (!previous || at > previous.at || (at === previous.at && row.id > previous.id)) {
   latest.set(code, {...row.data, id:row.id});
  }
 }
 return latest;
}

let bodSummaryTicket = 0;
async function loadBodCommerceSummary(rep, host) {
 if (!host) return;
 const ticket = ++bodSummaryTicket;
 try {
  const params = new URLSearchParams();
  if (rep && rep !== 'all') params.set('rep', rep);
  if (month) params.set('month', month);
  const query = params.toString() ? '?' + params.toString() : '';
  const summary = await api('/api/commerce/summary' + query);
  if (!host.isConnected || ticket !== bodSummaryTicket) return;
  const money = value => new Intl.NumberFormat('vi-VN', {style:'currency', currency:'VND'}).format(value);
  const volume = new Intl.NumberFormat('vi-VN', {maximumFractionDigits:6});
  const monthLabel = summary.month ? summary.month.slice(5) + '/' + summary.month.slice(0,4) : 'k\u1EF3 hi\u1EC7n t\u1EA1i';
  let body = line('S\u1EA3n l\u01B0\u1EE3ng h\xF3a \u0111\u01A1n (' + monthLabel + ')', safe(volume.format(summary.monthlyLiters)) + ' L' + (summary.monthlyParts ? ' \xB7 ' + safe(f(summary.monthlyParts)) + ' ph\u1EE5 t\xF9ng' : '')) +
   line('Kh\xE1ch mua trong k\u1EF3 / \u0110\u1EA1t \u2265 18 L', safe(f(summary.buyingCustomers)) + ' kh\xE1ch / ' + safe(f(summary.qualifiedGarages18L)) + ' gara') +
   line('T\u1ED5ng d\u01B0 n\u1EE3 ph\u1EA3i thu (' + summary.invoiceCount + ' H\u0110)', safe(money(summary.totalOutstanding))) +
   line('N\u1EE3 qu\xE1 h\u1EA1n (' + summary.overdueInvoiceCount + ' H\u0110)', '<span class="'+(summary.overdueInvoiceCount?'warn':'')+'">'+safe(money(summary.overdueOutstanding))+'</span>') +
   line('Tu\u1ED5i n\u1EE3 \xB7 C\xF2n h\u1EA1n / 1\u201330 ng\xE0y / >30 ng\xE0y',
    safe(f(summary.aging.current.count)) + ' / ' + safe(f(summary.aging.overdue1To30.count)) + ' / ' + safe(f(summary.aging.overdueOver30.count)) + ' H\u0110');

  if (summary.topOverdue?.length) {
   body += '<details><summary>Kh\xE1ch c\xF3 c\xF4ng n\u1EE3 qu\xE1 h\u1EA1n c\u1EA7n l\u01B0u \xFD (' + summary.topOverdue.length + ')</summary>' +
    summary.topOverdue.map(item =>
     '<div class="statline">' + codeLink(item.code, item.name + ' \xB7 ' + item.code) +
     '<b class="warn">' + safe(money(item.overdueAmount)) + ' \xB7 ' + safe(f(item.maxDaysOverdue)) + ' ng\xE0y</b></div>'
    ).join('') + '</details>';
  }
  if (summary.topReasons?.length) {
   body += '<details><summary>L\xFD do ch\u01B0a mua ph\u1ED5 bi\u1EBFn</summary>' +
    summary.topReasons.slice(0, 4).map(r => line(r.label, safe(f(r.count)) + ' kh\xE1ch')).join('') + '</details>';
  }
  body += '<p class="hint" style="margin-top:10px"><a class="back-bod" href="#customer">Tra c\u1EE9u chi ti\u1EBFt theo m\xE3 kh\xE1ch h\xE0ng</a></p>';
  host.innerHTML = box('Mua h\xE0ng v\xE0 tu\u1ED5i n\u1EE3 ph\u1EA3i thu', 'T\u1ED5ng h\u1EE3p ch\u1EE9ng t\u1EEB t\xEDnh \u0111\u1EBFn ' + safe(vnDate(summary.asOf)) + '.', body);
 } catch {
  if (!host.isConnected || ticket !== bodSummaryTicket) return;
  host.innerHTML = box('Mua h\xE0ng v\xE0 c\xF4ng n\u1EE3', 'Tra c\u1EE9u theo m\xE3 kh\xE1ch h\xE0ng.',
   '<p>Xem ng\xE0y mua g\u1EA7n nh\u1EA5t, s\u1EA3n l\u01B0\u1EE3ng t\u1EEBng th\xE1ng theo s\u1EA3n ph\u1EA9m v\xE0 d\u01B0 n\u1EE3 t\u1EEBng ch\u1EE9ng t\u1EEB.</p><a class="back-bod" href="#customer">Tra c\u1EE9u kh\xE1ch h\xE0ng</a>');
 }
}

async function loadCustomerCommerceReport(code, host) {
 if (!host) return;
 try {
  const report = await api('/api/commerce/customer/' + encodeURIComponent(code));
  if (!host.isConnected) return;
  const volume = new Intl.NumberFormat('vi-VN', {maximumFractionDigits:6});
  const months = report.months;
  const debts = report.debts;
  const money = value => new Intl.NumberFormat('vi-VN', {style:'currency', currency:'VND'}).format(value);
  let purchases = '';
  if (report.lastImportedDate) {
   purchases += line('Ng\xE0y mua g\u1EA7n nh\u1EA5t theo ch\u1EE9ng t\u1EEB', safe(vnDate(report.lastImportedDate)));
  } else {
   purchases += '<p class="hint">Ch\u01B0a c\xF3 giao d\u1ECBch mua h\xE0ng \u0111\u01B0\u1EE3c nh\u1EADp cho m\xE3 kh\xE1ch n\xE0y.</p>';
   if (report.legacyPurchaseDate) {
    purchases += line('Ng\xE0y mua trong h\u1ED3 s\u01A1 CRM c\u0169', safe(vnDate(report.legacyPurchaseDate)));
   }
  }
  if (months.length) {
   purchases += '<label class="control">Th\xE1ng mua h\xE0ng <select data-report-month></select></label><div data-report-products></div>';
  }
  let balances = '<p class="hint">Ch\u01B0a c\xF3 ch\u1EE9ng t\u1EEB c\xF4ng n\u1EE3 cho m\xE3 kh\xE1ch n\xE0y.</p>';
  if (debts.length) {
   balances = line('T\u1ED5ng d\u01B0 n\u1EE3', safe(money(report.totalOutstanding))) +
    line('Trong \u0111\xF3 qu\xE1 h\u1EA1n', safe(money(report.overdueOutstanding))) +
    '<div class="scroll"><table class="table"><thead><tr><th>Ch\u1EE9ng t\u1EEB</th><th>\u0110\u1EBFn h\u1EA1n</th><th class="n">C\xF2n ph\u1EA3i thu</th><th>T\xECnh tr\u1EA1ng</th><th>Ghi ch\xFA</th></tr></thead><tbody>' +
    debts.map(d => '<tr><td>'+safe(d.invoice)+'</td><td>'+safe(vnDate(d.dueDate))+'</td><td class="n">'+
     safe(money(d.outstanding))+'</td><td>'+safe(d.status)+(d.daysOverdue>0?' \xB7 '+safe(f(d.daysOverdue))+' ng\xE0y':'')+
     '</td><td class="wrap">'+safe(d.note || '\u2014')+'</td></tr>').join('')+'</tbody></table></div>';
  }
  host.innerHTML = box('L\u1ECBch s\u1EED mua h\xE0ng', 'S\u1EA3n l\u01B0\u1EE3ng theo th\xE1ng, s\u1EA3n ph\u1EA9m (l\xEDt) v\xE0 ph\u1EE5 t\xF9ng (chi\u1EBFc).', purchases) +
   box('C\xF4ng n\u1EE3', 'S\u1ED1 ng\xE0y qu\xE1 h\u1EA1n t\xEDnh \u0111\u1EBFn '+safe(vnDate(report.asOf))+'.', balances);
  const selector = host.querySelector('[data-report-month]');
  if (!selector) return;
  const byMonth = new Map(months.map(m=>[m.month,m]));
  selector.innerHTML = [...byMonth.keys()].sort().reverse().map(m=>opt(m,m.slice(5)+'/'+m.slice(0,4))).join('');
  function productsForMonth() {
   const current = byMonth.get(selector.value);
   const hasParts = current.products.some(p => (p.parts || 0) > 0);
   host.querySelector('[data-report-products]').innerHTML =
    line('S\u1EA3n l\u01B0\u1EE3ng th\xE1ng', safe(volume.format(current.liters))+' L' + (current.parts ? ' \xB7 ' + safe(f(current.parts)) + ' chi\u1EBFc ph\u1EE5 t\xF9ng' : '')) +
    '<div class="scroll"><table class="table"><thead><tr><th>SKU</th><th>S\u1EA3n ph\u1EA9m</th><th class="n">L\xEDt</th>'+(hasParts?'<th class="n">Ph\u1EE5 t\xF9ng</th>':'')+'</tr></thead><tbody>' +
    current.products.map(p=>'<tr><td>'+safe(p.sku)+'</td><td class="wrap">'+safe(p.product)+'</td><td class="n">'+
     safe(volume.format(p.liters))+'</td>'+(hasParts?'<td class="n">'+safe(f(p.parts||0))+'</td>':'')+'</tr>').join('')+'</tbody></table></div>';
  }
  selector.onchange = productsForMonth;
  productsForMonth();
 } catch {
  if (!host.isConnected) return;
  host.innerHTML = '<div class="box"><p role="status">Ch\u01B0a t\u1EA3i \u0111\u01B0\u1EE3c d\u1EEF li\u1EC7u mua h\xE0ng v\xE0 c\xF4ng n\u1EE3 c\u1EE7a kh\xE1ch n\xE0y.</p><button type="button">Th\u1EED l\u1EA1i</button></div>';
  host.querySelector('button').onclick = () => {
   host.textContent = '\u0110ang t\u1EA3i l\u1EA1i\u2026';
   loadCustomerCommerceReport(code, host);
  };
 }
}
`;var Ta=`<!doctype html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="light"><title>IDS | B\xE1o c\xE1o \u0111i\u1EC1u h\xE0nh</title><style>:root{--ink:#172f38;--teal:#005951;--pale:#e4f3ed;--muted:#50656b;--line:#cddbd9;--canvas:#f3f6f3;--nav:#103b3d;--gold:#976000;--goldbg:#fff5df;--white:#fff;font-family:Inter,"Segoe UI",Arial,sans-serif;color:var(--ink);font-size:15px}
*{box-sizing:border-box}body{margin:0;background:var(--canvas)}button,input,select{font:inherit}button,select,summary{cursor:pointer}a{color:inherit}.skip{position:absolute;top:-90px}.skip:focus{top:0;z-index:2;background:#fff;padding:12px}
header{background:var(--nav);color:#fff;border-bottom:3px solid #68b29a}.headin{max-width:1280px;margin:auto;padding:0 28px;min-height:66px;display:flex;align-items:center;gap:13px}.brand{font-size:33px;font-weight:850;font-style:italic;line-height:1;text-decoration:none;letter-spacing:-2px}.brandname{font-size:14px;color:#d7e7e5;border-left:1px solid #638581;padding-left:15px}.headin nav{display:flex;align-self:stretch;margin-left:28px;gap:12px;align-items:stretch}.headin nav a{display:flex;align-items:center;padding:3px 9px 0;text-decoration:none;font-weight:650;color:#c7ded9;border-bottom:3px solid transparent;font-size:14px}.headin nav a[aria-current=page]{border-color:#8ed5b2;color:#fff}.role{margin-left:auto;font-weight:600;font-size:13px;color:#e4f0e9;white-space:nowrap}
.workspace{max-width:1280px;margin:auto;padding:21px 28px}.view[hidden]{display:none!important}#lookup{display:flex;align-items:center;justify-content:space-between;background:#fff;border:1px solid var(--line);border-radius:10px;padding:11px 16px;gap:12px}#searchForm,.searchbox,.trycodes{display:flex;align-items:center;gap:10px}#searchForm{gap:15px}#searchForm label{font-size:14px;font-weight:700;white-space:nowrap}input,select{border:1px solid #9eb5af;border-radius:6px;background:#fff;color:var(--ink);padding:8px 10px}input{width:224px}button{border:1px solid #a3bcb3;border-radius:6px;background:#fff;color:var(--teal);padding:8px 12px;font-weight:650;font-size:14px}.act{background:var(--teal);color:#fff;border-color:var(--teal);padding:8px 17px}.trycodes{gap:7px}.trycodes span{font-size:13px;color:var(--muted)}.trycodes button{border:0;text-decoration:underline;text-underline-offset:3px;font-size:13px;padding:7px 4px}.workspace button:hover{filter:brightness(.95)}button:focus-visible,a:focus-visible,input:focus-visible,select:focus-visible,summary:focus-visible{outline:3px solid #c48520;outline-offset:2px}
.view{padding-top:25px}.bar{display:flex;gap:15px;align-items:center;justify-content:space-between}.bar>div:first-child{min-width:0}.bar .actions{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.eyebrow{font-size:11.5px;color:var(--teal);letter-spacing:.10em;text-transform:uppercase;font-weight:750;margin:0 0 5px}h1{font-size:clamp(26px,3vw,38px);letter-spacing:-.04em;line-height:1.15;margin:0 0 7px}h2,h3{line-height:1.2;margin:0;letter-spacing:-.023em}h2{font-size:21px}h3{font-size:16.5px}.sub,.hint{color:var(--muted);font-size:13px;line-height:1.45;margin:4px 0 0}.hint{margin:8px 0 0}.date,.tag,.missing{display:inline-flex;align-items:center;border-radius:5px;background:var(--pale);color:#174c3d;padding:4px 7px;font-size:12px;font-weight:650;white-space:normal}.missing{background:#eff2f1;color:#4a6364}.date{background:#eff2f1;color:#446066}
.box{border:1px solid var(--line);border-radius:10px;background:var(--white);padding:19px 20px;min-width:0}.view>.box,.view>.twocol,.view>.cards,.view>.threesections{margin-top:16px}.sectiontop{display:flex;justify-content:space-between;align-items:flex-start;gap:15px;margin-bottom:12px}.sectiontop .sub{margin-top:5px}.control{display:flex;align-items:center;gap:7px;font-size:13px;color:var(--muted)}.control select{max-width:240px;padding:6px 8px;font-size:13px}
.cards{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}.card{padding:13px 15px;background:#f5f8f6;border:1px solid #d2deda;border-radius:8px}.card:first-child{background:#e7f3ec}.label{font-size:13px;font-weight:600;color:var(--muted)}.big{display:block;font-weight:750;font-size:clamp(22px,2.4vw,30px);letter-spacing:-.04em;line-height:1.2;margin:5px 0 1px}.big small{font-size:.50em;letter-spacing:0}.small{font-size:12px;color:var(--muted);line-height:1.4}.track{display:block;background:#d2e1d9;height:5px;border-radius:6px;margin:9px 0 0}.track i{display:block;height:100%;background:#468267;border-radius:6px}
.scroll{width:100%;overflow:auto}.table{width:100%;border-collapse:collapse;font-size:13px}.table th,.table td{padding:8px 7px;text-align:left;border-bottom:1px solid #dbe4e0;white-space:nowrap}.table th{font-size:12px;color:var(--muted);font-weight:620;background:#f4f7f5}.table .n{text-align:right;font-variant-numeric:tabular-nums}.table tr:last-child td{border-bottom:0}.table b{font-weight:700}.table .source-total{background:#edf5ef;font-weight:720}.table button,.link{background:transparent;border:0;color:var(--teal);padding:2px 0;text-decoration:underline;text-underline-offset:3px;font-size:inherit;font-weight:650}.tablewrap{margin-top:14px}.table caption{text-align:left;padding:0 0 7px;font-weight:650}.aside-note{font-size:12px;color:#71501a;background:var(--goldbg);padding:9px 11px;border-left:3px solid #cca758;margin-top:10px;line-height:1.4}.twocol{display:grid;grid-template-columns:1.2fr 1fr;gap:15px}.threesections{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:13px}.statline{display:flex;border-bottom:1px solid var(--line);justify-content:space-between;align-items:center;gap:12px;padding:8px 0;font-size:13px}.statline:last-child{border:none}.statline b{text-align:right}.mini{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;padding:4px 0 9px}.mini b{font-size:23px;display:block}.mini span{font-size:12px;color:var(--muted)}details{margin-top:12px}summary{color:var(--teal);font-size:13px;font-weight:650}.rowgap{display:flex;gap:10px;flex-wrap:wrap}.metas{display:flex;flex-wrap:wrap;align-items:center;gap:8px}.metas>span{display:inline-block;font-size:13px;color:var(--muted)}.metas .code{color:#15553c;background:#e3f1e8;padding:4px 8px;border-radius:5px;font-weight:700}.info{padding-top:3px;line-height:1.45}.field{padding:5px 0;font-size:13px;display:grid;grid-template-columns:minmax(110px,40%) 1fr;gap:10px}.field span{color:var(--muted)}.field b{font-weight:650}.rule{border:0;border-bottom:1px solid var(--line);margin:11px 0}.inlinehead{margin:11px 0 5px}.warn{color:#75531a}.foot{display:flex;justify-content:space-between;gap:15px;border-top:1px solid var(--line);font-size:11px;color:var(--muted);padding:13px 0 4px;margin-top:23px}.noresults{max-width:850px;margin:12px auto 0;padding:33px}.noresults h1{font-size:28px}.noresults p{line-height:1.5}.picker{display:flex;align-items:center;gap:12px}.picker label{font-size:13px}.pager{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:8px}.pager small{color:var(--muted)}.pager>div{display:flex;gap:5px}.pager button{padding:5px 10px}button:disabled{opacity:.45;cursor:default}#msg:not(:empty){padding:10px 15px;background:#fff0d7;margin-top:6px}abbr{text-decoration:none}
@media(max-width:860px){.headin{gap:9px;padding:0 15px}.headin nav{margin-left:10px;gap:1px}.workspace{padding:12px 14px}.trycodes span,.brandname{display:none}.cards{grid-template-columns:repeat(2,minmax(0,1fr))}.threesections{grid-template-columns:1fr 1fr}.box{padding:14px}.threesections>.box:last-child:nth-child(odd){grid-column:1/-1}.mini{grid-template-columns:1fr 1fr}.role{font-size:12px}.bar{align-items:flex-start}}
@media(max-width:620px){.headin{flex-wrap:wrap;gap:8px;min-height:80px;padding-top:8px}.headin nav{width:100%;margin:0;order:3;min-height:35px}.brandname{display:inline-block}.brand{font-size:24px}.role{margin-left:auto}.workspace{padding:10px}#lookup{display:block;padding:10px}.trycodes{margin-top:4px}#searchForm{display:block}.searchbox{margin-top:4px}.searchbox input{min-width:0;flex:1}.view{padding-top:19px}.bar,.sectiontop{align-items:flex-start;flex-wrap:wrap}.bar .actions{justify-content:flex-start}.threesections,.twocol{grid-template-columns:1fr}.cards{gap:8px}.card{padding:12px 8px}.foot{font-size:10px}.threesections>.box:last-child:nth-child(odd){grid-column:auto}.picker{flex-wrap:wrap}.control select{max-width:190px}.mini{grid-template-columns:repeat(4,minmax(0,1fr))}.field{grid-template-columns:115px 1fr}}
@media print{@page{size:A4 landscape;margin:8mm}body{background:#fff}header,#lookup,#code-message,#startup,.foot,.actions,.control,.no-print,.skip,.picker,.pager{display:none!important}.workspace{max-width:100%;padding:0}.view{padding:0}.view[hidden]{display:none!important}.box,.card{box-shadow:none;break-inside:avoid}.view>.box,.view>.twocol,.view>.cards,.view>.threesections{margin-top:9px}.box{padding:10px}.twocol{grid-template-columns:1.2fr 1fr}.cards{grid-template-columns:repeat(4,minmax(0,1fr))}.threesections{grid-template-columns:repeat(3,minmax(0,1fr))}.table td,.table th{padding:4px}.scroll{overflow:visible}.big{font-size:21px}.foot,.noresults button{display:none}.table .link,.table button{text-decoration:none;color:inherit}h1{font-size:25px}}
.back-bod{font-weight:650;color:var(--teal);font-size:14px;text-underline-offset:3px;padding:10px 2px}#startup{margin:12px 0}.empty-row{text-align:center!important;color:var(--muted)}#lookup button,#lookup input,.pager button{min-height:44px}#lookup input{font-size:16px}[aria-invalid="true"]{border-color:#a34721}#code-message{margin:6px 0 0;color:#8b3819;font-size:14px}#directoryBox{scroll-margin-top:12px}#customer h1{overflow-wrap:anywhere}
.session-panel button.panel-btn{width:100%;margin-top:.45rem;text-align:center}
@media(max-width:620px){.bar .actions button{min-height:44px}.control select,.picker select{min-height:44px;font-size:16px}.picker select{max-width:100%}}
/* IDS_CSS */
@media(max-width:920px){.headin #workNav{grid-template-columns:repeat(4,minmax(0,1fr))}}
@media(max-width:520px){.headin #workNav{grid-template-columns:repeat(2,minmax(0,1fr))}.headin #workNav a{font-size:.94rem}}
</style></head>
<body><a class="skip" href="#main">\u0110\u1EBFn n\u1ED9i dung</a>
<header>
 <div class="headin">
  <a class="brand" href="/" aria-label="Trang l\xE0m vi\u1EC7c IDS">IDS</a>
  <div class="brand-block"><span class="brandline">Qu\u1EA3n l\xFD b\xE1n h\xE0ng</span><span class="brandname" id="brandName">IDS CRM</span></div>
  <nav id="workNav" aria-label="\u0110i\u1EC1u h\xE0nh kinh doanh">
   <a id="navBod" href="#bod">B\xE1o c\xE1o \u0111i\u1EC1u h\xE0nh</a>
   <a id="navProposals" href="#proposals">Duy\u1EC7t m\u1EDF \u0111i\u1EC3m</a>
   <a id="navCare" href="#care">Ch\u0103m s\xF3c kh\xE1ch h\xE0ng</a>
   <a id="navCus" href="#customer">Tra c\u1EE9u kh\xE1ch h\xE0ng</a>
  </nav>
  <a class="portal-link" id="accountsLink" href="/accounts" hidden>T\xE0i kho\u1EA3n nh\xE2n s\u1EF1</a>
  <details class="session-menu">
   <summary>T\xE0i kho\u1EA3n</summary>
   <div class="session-panel">
    <strong id="sessionRole"></strong>
    <span id="sessionEmail"></span>
    <a id="rootSaleLink" href="/sale" hidden>Kh\xF4ng gian Sale</a>
    <a id="navAdmin" href="/admin" hidden>Kh\xF4ng gian Sale Admin</a>
    <a id="workLink" href="/director" hidden>B\xE1o c\xE1o \u0111i\u1EC1u h\xE0nh</a>
    <a href="/login">Kh\xF4ng gian c\u1EE7a t\xF4i</a>
    <button type="button" class="panel-btn" id="changePwdBtn" hidden>\u0110\u1ED5i m\u1EADt kh\u1EA9u</button>
    <form id="logoutForm" method="post" action="/api/auth/logout" target="_top"><button type="submit">\u0110\u0103ng xu\u1EA5t</button></form>
   </div>
  </details>
 </div>
</header>
<main id="main" tabindex="-1"><div class="workspace"><section id="lookup" hidden aria-label="Tra c\u1EE9u kh\xE1ch h\xE0ng"><form id="searchForm" role="search" novalidate><label for="code">M\xE3 kh\xE1ch h\xE0ng</label><div class="searchbox"><input id="code" name="code" aria-describedby="code-message" enterkeyhint="search" placeholder="Nh\u1EADp m\xE3 10 ch\u1EEF s\u1ED1" inputmode="numeric" autocomplete="off" spellcheck="false" type="text"><button type="submit" class="act">Tra c\u1EE9u</button></div></form><div class="trycodes" id="quickCustomers" hidden></div></section>
<p id="code-message" role="status" hidden></p>
<p id="startup" class="aside-note" role="status">\u0110ang t\u1EA3i d\u1EEF li\u1EC7u IDS\u2026</p><p id="sync" class="sync" role="status"></p><div id="care" class="view" hidden></div><div id="admin" class="view" hidden></div><dialog id="editor" aria-labelledby="editor-title"></dialog><div id="bod" class="view" hidden></div><div id="customer" class="view" hidden></div></div></main>
<script id="data" type="application/json">__IDS_SEED__<\/script><script>'use strict';
(() => {
 if (document.documentElement.dataset.demo) return;
 const nativeFetch = window.fetch.bind(window);
 const p = new URLSearchParams(location.search);
 if (p.has('api')) {
  const v = (p.get('api') || '').trim().replace(/\\/$/, '');
  try { if (!v || v === 'reset') localStorage.removeItem('ids-crm-api-origin'); else if (/^https?:\\/\\//i.test(v)) localStorage.setItem('ids-crm-api-origin', v); } catch {}
 }
 let apiOrigin = '';
 try { apiOrigin = localStorage.getItem('ids-crm-api-origin') || ''; } catch {}
 window.idsApiUrl = path => (apiOrigin && path.startsWith('/')) ? apiOrigin + path : path;
 if (apiOrigin && apiOrigin !== location.origin) {
  window.fetch = (input, init = {}) => {
   const raw = typeof input === 'string' ? input : input.url;
   const u = new URL(raw, location.href);
   if (u.origin === location.origin && (u.pathname.startsWith('/api/') || u.pathname.startsWith('/templates/'))) {
    const headers = new Headers(init.headers || (input instanceof Request ? input.headers : undefined));
    try { const t = sessionStorage.getItem('ids-crm-auth-token'); if (t && !headers.has('Authorization')) headers.set('Authorization', 'Bearer ' + t); } catch {}
    return nativeFetch(apiOrigin + u.pathname + u.search, { ...init, headers, mode: 'cors' });
   }
   return nativeFetch(input, init);
  };
 }
})();
/* IDS_PROPOSAL_PHOTOS */
const workspaceKind=document.documentElement.dataset.workspace||location.pathname.replace(/\\/+$/,'').split('/').pop()||'director';
const adminWorkspace=workspaceKind==='admin';
const supervisorWorkspace=workspaceKind==='supervisor';
const source=JSON.parse(document.getElementById('data').textContent);
const {sales}=source;
const directory=source.directory.slice();
const byCode=new Map();
for(const r of directory){if(r[0])byCode.set(r[0],[...(byCode.get(r[0])||[]),r]);}
const $=s=>document.getElementById(s);
const safe=v=>String(v??'').replace(/[&<>"']/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[k]));
const f=v=>typeof v==='number'?new Intl.NumberFormat('vi-VN').format(v):'\u2014';
const pct=v=>v==null?'\u2014':new Intl.NumberFormat('vi-VN',{maximumFractionDigits:1}).format(v*100)+'%';
const opt=(v,label)=>'<option value="'+safe(v)+'">'+safe(label)+'</option>';
const miss=t=>'<span class="missing">'+safe(t)+'</span>';
const line=(n,v)=>'<div class="statline"><span>'+safe(n)+'</span><b>'+v+'</b></div>';
const field=(key,val)=>'<div class="field"><span>'+safe(key)+'</span><b>'+safe(val??'Ch\u01B0a c\xF3 d\u1EEF li\u1EC7u')+'</b></div>';
const box=(t,sub,content)=>'<section class="box"><div class="sectiontop"><div><h2>'+t+'</h2><p class="sub">'+sub+'</p></div></div>'+content+'</section>';
const val=(label,value,detail,progress)=>'<div class="card"><span class="label">'+label+'</span><b class="big">'+value+'</b><span class="small">'+detail+'</span>'+(progress!=null?'<span class="track"><i style="width:'+Math.min(100,progress)+'%"></i></span>':'')+'</div>';
const pr='<button type="button" data-export-pco>Xu\u1EA5t CSV PCO</button><button type="button" data-print>In m\xE0n h\xECnh</button>';
const prSimple='<button type="button" data-print>In m\xE0n h\xECnh</button>';
let dsr='all',crmRep='all',directoryRep='all',directoryStatus='all',directoryPage=0;
const statusLink=(v,text)=>'<button type="button" class="link" data-status="'+safe(v)+'">'+safe(text)+'</button>';
const codeLink=(id,text)=>'<button class="link" type="button" data-code="'+safe(id)+'">'+safe(text||id)+'</button>';
function bodEyebrow(){
 if(workspaceRole==='supervisor'||supervisorWorkspace)return 'Gi\xE1m s\xE1t kinh doanh';
 if(workspaceRole==='root')return 'Admin Root \xB7 \u0110i\u1EC1u h\xE0nh';
 return 'Ban Gi\xE1m \u0111\u1ED1c';
}
function dashboard(){
 if(adminWorkspace||(!liveReady&&!stateFailed))return;
 const directoryOpen=$('directoryBox')?.open ?? false;
 const scope=pcoScope();
 const {row,rows,isGroup}=scope;
 const roster=directory.filter(r=>crmRep==='all'||r[2]===crmRep);
 const outcomes=reportedPurchaseOutcomes(records);
 const n=roster.length,purchased=roster.filter(r=>(outcomes.get(r[0])?.buyStatus||r[10])==='\u0110\xE3 mua').length,unbought=roster.filter(r=>(outcomes.get(r[0])?.buyStatus||r[10])==='Ch\u01B0a mua').length,contacts=roster.reduce((s,r)=>s+(r[7]||0),0);
 const pcoBody=(r)=>'<tr><td>'+safe(r[0])+'</td>'+[r[1],r[3]].map(c=>'<td class="n">'+f(c)+'</td>').join('')+'<td class="n">'+pct(r[6])+'</td>'+[r[2],r[4]].map(c=>'<td class="n">'+f(c)+'</td>').join('')+'<td class="n">'+pct(r[7])+'</td><td class="n">'+f(r[5]??0)+'</td></tr>';
 $('bod').innerHTML='<div class="bar"><div><p class="eyebrow">'+safe(bodEyebrow())+'</p><h1>B\xE1o c\xE1o \u0111i\u1EC1u h\xE0nh</h1><p class="sub">K\u1EBFt qu\u1EA3 b\xE1n h\xE0ng, ph\u1EE5 t\xF9ng, c\xF4ng n\u1EE3 v\xE0 ti\u1EBFn \u0111\u1ED9 h\u1EE3p \u0111\u1ED3ng \u0111\u1EA7u t\u01B0.</p></div><div class="actions">'+pr+'</div></div>'+
 '<nav class="report-nav no-print" aria-label="C\xE1c ph\u1EA7n c\u1EE7a b\xE1o c\xE1o"><button type="button" data-jump="pcoReport">K\u1EBFt qu\u1EA3 PCO</button><button type="button" data-jump="careReport">Ch\u0103m s\xF3c</button><button type="button" data-jump="bodCommerceBox">Mua h\xE0ng & C\xF4ng n\u1EE3</button><button type="button" data-jump="investmentReport">H\u1EE3p \u0111\u1ED3ng \u0111\u1EA7u t\u01B0</button><button type="button" data-jump="directoryBox">Danh m\u1EE5c kh\xE1ch</button></nav><section class="box" id="pcoReport"><div class="sectiontop"><div><h2>K\u1EBFt qu\u1EA3 PCO</h2><p class="sub">'+safe(scope.caption)+'</p></div><div class="filters"><label class="control">Th\xE1ng <select id="pcoMonth">'+(scope.months.length?scope.months.map(m=>opt(m,m)).join(''):opt('','Ch\u01B0a c\xF3 k\u1EF3'))+'</select></label><label class="control">Ph\u1EA1m vi <select id="dsr">'+scope.options+'</select></label></div></div>'+
 '<div class="cards">'+val('S\u1EA3n l\u01B0\u1EE3ng b\xE1n ra',f(row[3])+' <small>L</small>',f(row[1])+' L ch\u1EC9 ti\xEAu \xB7 '+pct(row[6]),row[6]==null?null:100*row[6])+val('\u0110i\u1EC3m b\xE1n 18 L',f(row[4])+' <small>gara</small>',f(row[2])+' gara ch\u1EC9 ti\xEAu \xB7 '+pct(row[7]),row[7]==null?null:100*row[7])+val('Ph\u1EE5 t\xF9ng',f(row[5]??0)+' <small>chi\u1EBFc</small>','S\u1ED1 chi\u1EBFc ph\u1EE5 t\xF9ng ghi nh\u1EADn trong k\u1EF3')+val('DSR trong ph\u1EA1m vi',String(rows.length),isGroup?'S\u1ED1 d\xF2ng nh\xE2n vi\xEAn trong ph\u1EA1m vi':'D\xF2ng Sale \u0111ang ch\u1ECDn')+'</div>'+
 '<div class="scroll tablewrap"><table class="table"><thead><tr><th>DSR</th><th class="n">Ch\u1EC9 ti\xEAu (L)</th><th class="n">\u0110\u1EA1t (L)</th><th class="n">% l\xEDt</th><th class="n">Ch\u1EC9 ti\xEAu gara</th><th class="n">Gara \u0111\u1EA1t</th><th class="n">% gara</th><th class="n">Ph\u1EE5 t\xF9ng (chi\u1EBFc)</th></tr></thead><tbody>'+(rows.map(pcoBody).join('')||'<tr><td colspan="8" class="empty-row">Ch\u01B0a c\xF3 d\xF2ng nh\xE2n vi\xEAn trong ph\u1EA1m vi n\xE0y.</td></tr>')+'</tbody></table></div>'+
 scope.note+'</section><div class="report-section" id="careReport">'+bodCare()+'</div>'+
 '<div class="twocol"><section class="box"><div class="sectiontop"><div><h2>Ho\u1EA1t \u0111\u1ED9ng CRM</h2><p class="sub">K\u1EBFt qu\u1EA3 mua theo l\u1EA7n ch\u0103m s\xF3c m\u1EDBi nh\u1EA5t ho\u1EB7c ph\xE2n lo\u1EA1i s\u1EB5n c\xF3 trong h\u1ED3 s\u01A1.</p></div><label class="control">Sale <select id="crmRep">'+opt('all','T\u1EA5t c\u1EA3 Sale')+repOptions().map(([k,v])=>opt(k,v)).join('')+'</select></label></div>'+
 '<div class="mini"><div><b>'+n+'</b><span>Kh\xE1ch qu\u1EA3n l\xFD</span></div><div><b>'+new Set(roster.map(r=>r[2])).size+'</b><span>Sale</span></div><div><b>'+contacts+'</b><span>L\u01B0\u1EE3t li\xEAn h\u1EC7</span></div><div><b>'+purchased+'</b><span>'+statusLink('\u0110\xE3 mua','KH \u0111\xE3 mua')+'</span></div></div>'+
 line('Tr\u1EA1ng th\xE1i \u201CCh\u01B0a mua\u201D',statusLink('Ch\u01B0a mua',f(unbought)+' kh\xE1ch'))+line('Ch\u01B0a ph\xE2n lo\u1EA1i',statusLink('Ch\u01B0a ph\xE2n lo\u1EA1i',f(n-purchased-unbought)+' kh\xE1ch'))+line('Gh\xE9 th\u0103m c\xF3 \u1EA3nh trong nh\u1EADt k\xFD',safe(liveReady?careRows().filter(a=>a.data.photo&&(crmRep==='all'||a.data.rep===crmRep)).length:'0'))+
 '<details><summary>Xem ph\u1EA1m vi s\u1ED1 li\u1EC7u CRM</summary><p class="hint">T\u1EC7p ho\u1EA1t \u0111\u1ED9ng ghi s\u1ED1 l\u01B0\u1EE3t li\xEAn h\u1EC7 v\xE0 nh\xE3n mua do Sale nh\u1EADp. L\u01B0\u1EE3t gh\xE9 c\xF3 \u1EA3nh c\u1EA7n m\xE3 l\u01B0\u1EE3t v\xE0 \u1EA3nh ch\u1EE5p trong phi\xEAn.</p></details></section>'+
 '<div id="bodCommerceBox">'+box('Mua h\xE0ng v\xE0 tu\u1ED5i n\u1EE3 ph\u1EA3i thu','\u0110ang t\u1ED5ng h\u1EE3p ch\u1EE9ng t\u1EEB\u2026','<p class="hint">\u0110ang t\u1EA3i s\u1ED1 li\u1EC7u mua h\xE0ng v\xE0 c\xF4ng n\u1EE3\u2026</p>')+'</div>'+
 '</div><div class="report-section" id="investmentReport">'+investmentList()+'</div>'+
 '<details class="box no-print" id="directoryBox"'+(directoryOpen?' open':'')+'><summary>Danh m\u1EE5c tra c\u1EE9u \xB7 '+f(directory.length)+' m\xE3 CRM</summary><p class="hint">Ch\u1ECDn m\xE3 \u0111\u1EC3 m\u1EDF b\xE1o c\xE1o c\u1EE7a \u0111\xFAng kh\xE1ch h\xE0ng.</p><div class="picker"><label for="directoryRep">Sale ph\u1EE5 tr\xE1ch</label><select id="directoryRep">'+opt('all','T\u1EA5t c\u1EA3 Sale')+repOptions().map(([k,v])=>opt(k,v)).join('')+'</select><label for="directoryStatus">Tr\u1EA1ng th\xE1i mua</label><select id="directoryStatus">'+opt('all','T\u1EA5t c\u1EA3 tr\u1EA1ng th\xE1i')+['\u0110\xE3 mua','Ch\u01B0a mua','Ch\u01B0a ph\xE2n lo\u1EA1i'].map(s=>opt(s,s)).join('')+'</select><button class="link" type="button" id="resetDir">X\xF3a b\u1ED9 l\u1ECDc</button></div><div id="directoryTable"></div></details>';
 $('pcoMonth').value=month; $('pcoMonth').disabled=!scope.months.length; $('dsr').disabled=!scope.months.length; $('pcoMonth').onchange=e=>{month=e.target.value;dsr='all';dashboard()};
 $('dsr').value=dsr;$('crmRep').value=crmRep;$('directoryRep').value=directoryRep;$('directoryStatus').value=directoryStatus;
 $('dsr').onchange=e=>{dsr=e.target.value;dashboard();$('dsr').focus()};
 $('crmRep').onchange=e=>{crmRep=e.target.value;dashboard();$('crmRep').focus()};
 $('directoryRep').onchange=e=>{directoryRep=e.target.value;directoryPage=0;showDirectory()};
 $('directoryStatus').onchange=e=>{directoryStatus=e.target.value;directoryPage=0;showDirectory()};
 $('resetDir').onclick=()=>{directoryRep='all';directoryStatus='all';directoryPage=0;$('directoryRep').value='all';$('directoryStatus').value='all';showDirectory()};
 showDirectory();
 if(liveReady && typeof loadBodCommerceSummary==='function')loadBodCommerceSummary(crmRep,$('bodCommerceBox'));
}
function showDirectory(){
 const outcomes=reportedPurchaseOutcomes(records);
 const rows=directory.filter(r=>(directoryRep==='all'||r[2]===directoryRep)&&(directoryStatus==='all'||(outcomes.get(r[0])?.buyStatus||r[10]||'Ch\u01B0a ph\xE2n lo\u1EA1i')===directoryStatus));
 const pageSize=12;
 const start=directoryPage*pageSize,sub=rows.slice(start,start+pageSize);
 const tableRows=sub.length ? sub.map(r=>'<tr><td>'+codeLink(r[0])+'</td><td>'+safe(r[1])+'</td><td>'+safe(r[2])+'</td><td>'+safe(r[4])+'</td></tr>').join('') : '<tr><td class="empty-row" colspan="4">Kh\xF4ng c\xF3 kh\xE1ch h\xE0ng kh\u1EDBp b\u1ED9 l\u1ECDc.</td></tr>';
 $('directoryTable').innerHTML='<div class="scroll"><table class="table"><thead><tr><th>M\xE3 kh\xE1ch</th><th>T\xEAn kh\xE1ch h\xE0ng</th><th>Sale</th><th>Khu v\u1EF1c</th></tr></thead><tbody>'+tableRows+'</tbody></table></div><div class="pager"><small>'+(sub.length?f(start+1)+'\u2013'+f(start+sub.length):'0')+' / '+f(rows.length)+' kh\xE1ch</small><div><button id="prevDir"'+(start===0?' disabled':'')+'>Tr\u01B0\u1EDBc</button><button id="nextDir"'+(start+sub.length>=rows.length?' disabled':'')+'>Sau</button></div></div>';
 $('prevDir').onclick=()=>{directoryPage--;showDirectory()};$('nextDir').onclick=()=>{directoryPage++;showDirectory()};
}
function customerPage(id,status){
 const view=$('customer');
 if(!id||status){
  const text=status==='duplicate'?'Tr\xF9ng m\xE3 trong d\u1EEF li\u1EC7u ngu\u1ED3n':status==='missing'?'Kh\xF4ng t\xECm th\u1EA5y m\xE3 kh\xE1ch h\xE0ng':'Tra c\u1EE9u b\xE1o c\xE1o kh\xE1ch h\xE0ng';
  const body=status==='missing'?'M\xE3 <b>'+safe(id)+'</b> ch\u01B0a xu\u1EA5t hi\u1EC7n trong danh m\u1EE5c kh\xE1ch h\xE0ng. Ki\u1EC3m tra l\u1EA1i m\xE3 v\xE0 tra c\u1EE9u.':status==='duplicate'?'M\xE3 <b>'+safe(id)+'</b> tr\u1ECF t\u1EDBi nhi\u1EC1u h\u1ED3 s\u01A1. C\u1EA7n \u0111\u1ED1i chi\u1EBFu ngu\u1ED3n \u0111\u1EC3 ch\u1ECDn \u0111\xFAng kh\xE1ch h\xE0ng.':'Nh\u1EADp m\xE3 kh\xE1ch h\xE0ng v\xE0o \xF4 t\xECm ki\u1EBFm ho\u1EB7c ch\u1ECDn kh\xE1ch trong danh m\u1EE5c tr\xEAn b\xE1o c\xE1o \u0111i\u1EC1u h\xE0nh.';
  view.innerHTML='<section class="box noresults"><p class="eyebrow">B\xE1o c\xE1o kh\xE1ch h\xE0ng</p><h1>'+text+'</h1><p>'+body+'</p></section>';
  return;
 }
 const r=byCode.get(id)?.[0],name=r?.[1]||id;
 const recentOutcome=reportedPurchaseOutcomes(records).get(id);
 const crmStatus=recentOutcome?.buyStatus||(r?r[10]||'Ch\u01B0a ph\xE2n lo\u1EA1i':'Ch\u01B0a c\xF3 b\u1EA3n ghi CRM theo m\xE3');
 view.innerHTML='<div class="bar"><div><p class="eyebrow">B\xE1o c\xE1o kh\xE1ch h\xE0ng</p><h1>'+safe(name)+'</h1><div class="metas"><span class="code">M\xE3 '+safe(id)+'</span><span>'+safe(r?.[4]||'')+'</span><span>\xB7</span><span>'+safe(r?'CRM \xB7 '+repLabel(r[2]):'Ngu\u1ED3n h\u1EE3p \u0111\u1ED3ng \u0111\u1EA7u t\u01B0')+'</span></div></div><div class="actions"><a class="back-bod" href="#bod">V\u1EC1 b\xE1o c\xE1o \u0111i\u1EC1u h\xE0nh</a>'+prSimple+'</div></div>'+
 '<div id="customerCommerce" class="twocol" aria-label="Mua h\xE0ng v\xE0 c\xF4ng n\u1EE3"><p class="hint" role="status">\u0110ang t\u1EA3i giao d\u1ECBch v\xE0 c\xF4ng n\u1EE3\u2026</p></div>'+
 customerCare(id)+investmentPanel(id)+'<div class="twocol">'+box('H\u1ED3 s\u01A1 v\xE0 ch\u0103m s\xF3c',r?'Th\xF4ng tin trong h\u1ED3 s\u01A1 CRM.':'H\u1ED3 s\u01A1 t\u1EEB m\u1EABu h\u1EE3p \u0111\u1ED3ng \u0111\u1EA7u t\u01B0.',
 field('Sale ph\u1EE5 tr\xE1ch',r?repLabel(r[2]):'Ch\u01B0a x\xE1c \u0111\u1ECBnh')+field('Lo\u1EA1i h\xECnh kinh doanh',r?.[3]||'Ch\u01B0a ghi nh\u1EADn')+field(recentOutcome?'K\u1EBFt qu\u1EA3 mua \u1EDF l\u1EA7n ch\u0103m s\xF3c g\u1EA7n nh\u1EA5t':'T\xECnh tr\u1EA1ng mua trong h\u1ED3 s\u01A1',crmStatus)+(recentOutcome?.reasonLabel?field('L\xFD do ch\u01B0a mua',recentOutcome.reasonLabel):'')+(r?field('Ph\u1EA3n h\u1ED3i ghi nh\u1EADn',r[11]||'Ch\u01B0a ghi nh\u1EADn')+field('Li\xEAn h\u1EC7 trong h\u1ED3 s\u01A1',r[6])+field('L\u01B0\u1EE3t li\xEAn h\u1EC7 trong h\u1ED3 s\u01A1',r[7]):field('Li\xEAn h\u1EC7 trong h\u1ED3 s\u01A1 CRM','Ch\u01B0a c\xF3 d\u1EEF li\u1EC7u g\u1ED1c'))+
 '')+
 box('Ch\u1EC9 ti\xEAu b\xE1n h\xE0ng theo kh\xE1ch','Theo s\u1ED1 li\u1EC7u trong h\u1ED3 s\u01A1 CRM.',
 field('Ch\u1EC9 ti\xEAu (l\xEDt)',r?f(r[8])+' L':'Ch\u01B0a c\xF3 b\u1EA3n giao ch\u1EC9 ti\xEAu')+field('Th\u1EF1c \u0111\u1EA1t',r&&r[9]!=null?f(r[9])+ ' L':'Ch\u01B0a nh\u1EADp')+field('T\u1EF7 l\u1EC7 ho\xE0n th\xE0nh',r&&r[8]>0&&r[9]!=null?pct(r[9]/r[8]):'Ch\u01B0a \u0111\u1EE7 c\u01A1 s\u1EDF t\xEDnh')+
 '<p class="hint">Ch\u1EC9 ti\xEAu trong h\u1ED3 s\u01A1 CRM \u0111\u01B0\u1EE3c theo d\xF5i ri\xEAng v\u1EDBi cam k\u1EBFt c\u1EE7a h\u1EE3p \u0111\u1ED3ng \u0111\u1EA7u t\u01B0.</p>')+'</div>'+
 '<div>'+
 (investments().some(c=>c.id===id)?box('Vi\u1EC7c c\u1EA7n theo d\xF5i','Theo bi\u1EC3u x\xE1c nh\u1EADn c\u1EE7a NPP IDS.','<p class="hint">Ti\u1EBFp t\u1EE5c ho\xE0n th\xE0nh s\u1EA3n l\u01B0\u1EE3ng cam k\u1EBFt c\xF2n l\u1EA1i c\u1EE7a h\u1EE3p \u0111\u1ED3ng.</p>'):box('\u0110\u1EA7u t\u01B0 v\xE0 s\u1EA3n l\u01B0\u1EE3ng','Tra \u0111\xFAng m\xE3 trong h\u1ED3 s\u01A1 h\u1EE3p \u0111\u1ED3ng.',miss('Ch\u01B0a c\xF3 h\u1ED3 s\u01A1 kh\u1EDBp m\xE3')+'<p class="hint">Ch\u01B0a x\xE1c \u0111\u1ECBnh kho\u1EA3n \u0111\u1EA7u t\u01B0, cam k\u1EBFt v\xE0 s\u1EA3n l\u01B0\u1EE3ng \u0111\u1EE7 \u0111i\u1EC1u ki\u1EC7n c\u1EE7a kh\xE1ch n\xE0y.</p>'))+'</div>';
 bindMatrix(id);
 loadCustomerCommerceReport(id,$('customerCommerce'));
}
function clearValidation(){
 if(adminWorkspace)return;
 $('code').removeAttribute('aria-invalid');
 $('code-message').hidden=true;
 $('code-message').textContent='';
}

function route(){
 if(!liveReady&&!stateFailed)return;
 const hash=location.hash;
 if(!adminWorkspace&&hash.split('/')[0]==='#admin'){
  location.replace('/admin');
  return;
 }
 stopCamera();
 if($('editor').open)$('editor').close();
 clearValidation();

 if(adminWorkspace){
  const section=hash.startsWith('#data/')?hash.slice(6):'customer';
  const category=Object.hasOwn(labels,section)?section:'customer';
  if(adminTab!==category){
   adminTab=category;
   adminSearch='';
   adminPageNo=0;
  }
  $('admin').hidden=false;
  document.title='IDS | Qu\u1EA3n tr\u1ECB d\u1EEF li\u1EC7u \xB7 '+labels[adminTab];
  adminPage();
  return;
 }

 const section=hash.split('/')[0];
 const view=section==='#proposals'?'proposals':section==='#customer'?'customer':section==='#care'?'care':'bod';
 for(const name of ['customer','bod','care'])$(name).hidden=name!==(view==='proposals'?'care':view);
 $('lookup').hidden=view==='care'||view==='proposals';
 for(const link of $('workNav').querySelectorAll('a')){
  if(link.hash==='#'+view)link.setAttribute('aria-current','page');
  else link.removeAttribute('aria-current');
 }
 if(view==='proposals'){
  document.title='IDS | Duy\u1EC7t \u0111\u1EC1 xu\u1EA5t m\u1EDF \u0111i\u1EC3m';
  proposalPage();
  return;
 }
 if(view==='care'){
  document.title='IDS | Ch\u0103m s\xF3c kh\xE1ch h\xE0ng';
  carePage();
  return;
 }
 if(view==='bod'){
  $('code').value='';
  document.title=workspaceRole==='supervisor'||supervisorWorkspace?'IDS | B\xE1o c\xE1o gi\xE1m s\xE1t':'IDS | B\xE1o c\xE1o \u0111i\u1EC1u h\xE0nh';
  return;
 }
 let id='';
 try { id=decodeURIComponent(hash.slice('#customer/'.length)).trim(); } catch {}
 const matchCount=(byCode.get(id)?.length||0)||(investments().some(c=>c.id===id)?1:0);
 $('code').value=id;
 customerPage(id,!id?'':matchCount>1?'duplicate':!matchCount?'missing':'');
 document.title='IDS | B\xE1o c\xE1o kh\xE1ch h\xE0ng'+(id?' \xB7 '+id:'');
}

function navigate(hash){
 if(location.hash!==hash){
  try { history.pushState(null,'',hash); }
  catch { location.hash=hash; }
 }
 route();
 window.scrollTo(0,0);
}

function openCode(code){
 navigate('#customer/'+encodeURIComponent(code));
 const heading=$('customer').querySelector('h1');
 if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true});}
}

$('code').addEventListener('input',clearValidation);
$('searchForm').addEventListener('submit',event=>{
 event.preventDefault();
 const input=$('code');
 const code=input.value.trim();
 if(!/^\\d{10}$/.test(code)){
  const message=$('code-message');
  input.setAttribute('aria-invalid','true');
  message.hidden=false;
  message.textContent=code?'M\xE3 kh\xE1ch h\xE0ng g\u1ED3m 10 ch\u1EEF s\u1ED1.':'Vui l\xF2ng nh\u1EADp m\xE3 kh\xE1ch h\xE0ng \u0111\u1EC3 tra c\u1EE9u.';
  input.focus();
  return;
 }
 openCode(code);
});

document.addEventListener('click',event=>{
 const link=event.target.closest('#workNav a,a.back-bod[href="#bod"]');
 if(!adminWorkspace&&link&&!event.metaKey&&!event.ctrlKey&&!event.shiftKey&&!event.altKey){
  event.preventDefault();
  navigate(link.hash);
  if(link.id==='navCus'&&!$('code').value)$('code').focus();
  return;
 }
 const button=event.target.closest('button');
 if(!button)return;
 if(button.dataset.jump){
  const target=$(button.dataset.jump);
  if(!target)return;
  if(target.tagName==='DETAILS')target.open=true;
  const heading=target.querySelector('h2,summary')||target;
  if(heading.tagName!=='SUMMARY')heading.tabIndex=-1;
  heading.focus({preventScroll:true});
  target.scrollIntoView({block:'start'});
  return;
 }
 if(button.dataset.status){
  directoryRep=crmRep;
  directoryStatus=button.dataset.status;
  directoryPage=0;
  $('directoryBox').open=true;
  $('directoryRep').value=directoryRep;
  $('directoryStatus').value=directoryStatus;
  showDirectory();
  $('directoryBox').scrollIntoView({block:'start'});
  return;
 }
 if(button.dataset.code)openCode(button.dataset.code);
 else if(button.hasAttribute('data-print'))window.print();
});

let printDetails=null;
window.addEventListener('beforeprint',()=>{
 const details=$('investmentDetails');
 if(details&&!$('customer').hidden&&!details.open){
  printDetails=details;
  details.open=true;
 }
});
window.addEventListener('afterprint',()=>{
 if(printDetails)printDetails.open=false;
 printDetails=null;
});
/* IDS_OPERATIONS */
/* IDS_COMMERCE_REPORT */
/* IDS_EXCEL */
/* IDS_COMMERCE_ADMIN */
function syncWorkspaceNavigation(state){
 const names={root:'Admin Root',saleadmin:'Sale Admin',director:'Gi\xE1m \u0111\u1ED1c',supervisor:'Gi\xE1m s\xE1t'};
 const roleName=names[state.role]||'';
 const root=state.role==='root';
 $('sessionRole').textContent=roleName;
 $('sessionEmail').textContent=[state.fullName,state.username,cleanEmail(state.email)].filter(Boolean).join(' \xB7 ');
 $('brandName').textContent=adminWorkspace?'Qu\u1EA3n tr\u1ECB d\u1EEF li\u1EC7u':roleName;
 $('rootSaleLink').hidden=!root;
 $('accountsLink').hidden=!root;
 $('workLink').hidden=!adminWorkspace||!root;
 $('navAdmin').hidden=adminWorkspace||!root;
 const isDemo=Boolean(document.documentElement.dataset.demo);
 if($('changePwdBtn'))$('changePwdBtn').hidden=isDemo||state.authSource!=='standalone';
 const logoutForm=$('logoutForm');
 if(logoutForm&&!isDemo){
  if(state.authSource==='chatgpt')logoutForm.action='/signout-with-chatgpt?return_to=%2Flogin';
  else{
   logoutForm.action='/api/auth/logout';
   logoutForm.onsubmit=()=>{try{sessionStorage.removeItem('ids-crm-auth-token')}catch{}};
  }
 }
}
$('workNav').hidden=adminWorkspace;
$('brandName').textContent=adminWorkspace?'Qu\u1EA3n tr\u1ECB d\u1EEF li\u1EC7u':supervisorWorkspace?'Gi\xE1m s\xE1t':'\u0110i\u1EC1u h\xE0nh kinh doanh';
if(adminWorkspace){
 $('lookup').remove();
 $('bod').remove();
 $('care').remove();
 $('customer').remove();
}else{
 $('admin').remove();
}
document.querySelector('.skip').addEventListener('click',event=>{
 event.preventDefault();
 $('main').focus();
});
window.addEventListener('hashchange',route);
loadState();
<\/script></body></html>
`;var Ca=`let records=[],isAdmin=false,liveReady=false,stateFailed=false,month='';
let adminTab='customer',adminSearch='',adminPageNo=0;
let careTab='care',repFilter='all',kindFilter='all',textFilter='';
let stream=null,captured=null,formSession=0;
const mediaUrl=p=>typeof window.demoMediaUrl==='function'?window.demoMediaUrl(p):(typeof window.idsApiUrl==='function'?window.idsApiUrl(p):p);
const cleanEmail=e=>(e&&!/@(example\\.invalid|ids\\.local)$/i.test(e))?e:'';
const repPattern=/^[A-Za-z0-9_-]{1,40}$/;
const repName=code=>Object.hasOwn(sales,code)?sales[code]:code;
const repLabel=code=>{
 const name=repName(code);
 return name&&name!==code?code+' \xB7 '+name:code;
};
function repOptions(){
 const codes=new Set(Object.keys(sales));
 for(const r of directory)if(r[2])codes.add(r[2]);
 for(const r of records)if(r.data.rep)codes.add(r.data.rep);
 return [...codes].sort().map(code=>[code,repLabel(code)]);
}
const kinds=['G\u1ECDi \u0111i\u1EC7n','Zalo / email','Gh\xE9 th\u0103m','Kh\xE1c'];
const statuses=['Ch\u1EDD xem x\xE9t','\u0110\xE3 duy\u1EC7t','T\u1EEB ch\u1ED1i'];
const labels={customer:'Kh\xE1ch h\xE0ng',care:'Nh\u1EADt k\xFD ch\u0103m s\xF3c',proposal:'\u0110\u1EC1 xu\u1EA5t m\u1EDF \u0111i\u1EC3m',purchases:'L\u1ECBch s\u1EED mua h\xE0ng',debts:'C\xF4ng n\u1EE3',reasons:'L\xFD do ch\u01B0a mua',pco:'K\u1EBFt qu\u1EA3 PCO',investment:'H\u1EE3p \u0111\u1ED3ng \u0111\u1EA7u t\u01B0'};
const vnDate=s=>s?s.split('-').reverse().join('/'):'';
const isoDate=s=>s?s.split('/').reverse().join('-'):'';
const localDay=(v=new Date())=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Ho_Chi_Minh'}).format(v);
const stamp=s=>new Date(s).toLocaleString('vi-VN',{timeZone:'Asia/Ho_Chi_Minh',dateStyle:'short',timeStyle:'short'});
const fold=s=>String(s||'').normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').replace(/\u0111/gi,'d').toLowerCase();
const matches=(text,query)=>fold(text).includes(fold(query.trim()));
const nameOf=id=>byCode.get(id)?.[0][1]||id;
const group=kind=>records.filter(r=>r.kind===kind);
const saved=(kind,id)=>records.find(r=>r.kind===kind&&r.id===id);
const careRows=()=>group('care').sort((a,b)=>b.data.at.localeCompare(a.data.at));
const action=(key,label,id='',primary=false)=>!adminWorkspace && (key==='new-care'||key==='new-proposal') ? '' : '<button type="button" data-action="'+safe(key)+'" data-id="'+safe(id)+'" class="'+(primary?'act':'')+'">'+safe(label)+'</button>';
const linkBtn=(hash,text)=>'<a class="back-bod" href="'+hash+'">'+safe(text)+'</a>';
const noRows=text=>'<p class="hint">'+safe(text)+'</p>';
const emptyState=()=>liveReady?'Ch\u01B0a c\xF3 ho\u1EA1t \u0111\u1ED9ng \u0111\u01B0\u1EE3c ghi tr\xEAn website.':stateFailed?'Ch\u01B0a t\u1EA3i \u0111\u01B0\u1EE3c d\u1EEF li\u1EC7u.':'\u0110ang t\u1EA3i d\u1EEF li\u1EC7u\u2026';
function mergeBase(kind,base){
 const map=new Map(base.map(r=>[r.id,r]));
 for(const r of group(kind))map.set(r.id,r);
 return [...map.values()];
}
function crmData(r){return {name:r[1],rep:r[2],segment:r[3]||'',area:r[4]||'',lastBuy:isoDate(r[5]),lastContact:isoDate(r[6]),contacts:r[7]||0,target:r[8],actual:r[9],status:r[10]||'',feedback:r[11]||''}}
function customerRecords(){
 const base=source.directory.map(r=>({id:r[0],version:0,data:crmData(r)}));
 return mergeBase('customer',base);
}
function updateDirectory(){
 const merged=new Map(source.directory.map(r=>[r[0],r]));
 for(const {id,data:d} of group('customer'))merged.set(id,[id,d.name,d.rep,d.segment,d.area,vnDate(d.lastBuy),vnDate(d.lastContact),d.contacts,d.target,d.actual,d.status||null,d.feedback||null]);
 directory.splice(0,directory.length,...merged.values());
 byCode.clear();for(const r of directory)byCode.set(r[0],[r]);
 const quick=$('quickCustomers');
 if(quick){
  quick.hidden=directory.length===0;
  quick.innerHTML=directory.length?'<span>M\u1EDF nhanh</span>'+directory.slice(0,2).map(r=>codeLink(r[0],r[1])).join(''):'';
 }
}
function pcoRecords(){return mergeBase('pco',source.pco)}
function ratio(a,b){return b>0&&a!=null?a/b:null}
function toPco(row){
 const d=row.data;
 return [d.name,d.liters,d.garages,d.actual,d.points,d.parts,ratio(d.actual,d.liters),ratio(d.points,d.garages)];
}
function sumPco(rows,label){
 const sum=key=>{
  const values=rows.map(row=>row.data[key]).filter(n=>n!=null);
  return values.length?values.reduce((a,b)=>a+b,0):null;
 };
 return [label,sum('liters'),sum('garages'),sum('actual'),sum('points'),sum('parts'),ratio(sum('actual'),sum('liters')),ratio(sum('points'),sum('garages'))];
}
function pcoScope(){
 const all=pcoRecords(),months=[...new Set(all.map(r=>r.data.month))].sort().reverse();
 if(!months.includes(month))month=months[0]||'';
 const rows=all.filter(r=>r.data.month===month);
 const members=rows.filter(r=>!r.data.isGroupTotal);
 const groups=[...new Set(rows.map(r=>r.data.groupName).filter(Boolean))].sort();
 const namedGroup=groups.find(g=>dsr==='group:'+g);
 const selected=members.find(r=>r.id===dsr);
 if(!selected&&!namedGroup)dsr='all';
 const details=namedGroup?members.filter(r=>r.data.groupName===namedGroup):members;
 const scopeLabel=namedGroup?'Nh\xF3m '+namedGroup:'T\u1EA5t c\u1EA3 nh\xE2n vi\xEAn';
 const reports=rows.filter(r=>r.data.isGroupTotal&&r.data.groupName===namedGroup);
 const sum=sumPco(details,scopeLabel);
 let result=selected?toPco(selected):sum,note='';
 if(namedGroup&&reports.length===1){
  result=toPco(reports[0]);
  note='<p class="hint">D\xF2ng t\u1ED5ng nh\xF3m '+f(result[3])+' L \xB7 C\u1ED9ng '+details.length+' d\xF2ng nh\xE2n vi\xEAn '+f(sum[3])+' L.</p>';
 }else if(namedGroup&&reports.length>1){
  note='<p class="hint">C\xF3 nhi\u1EC1u d\xF2ng t\u1ED5ng cho c\xF9ng nh\xF3m trong k\u1EF3. S\u1ED1 \u0111ang hi\u1EC3n th\u1ECB l\xE0 t\u1ED5ng c\xE1c d\xF2ng nh\xE2n vi\xEAn.</p>';
 }else if(!selected&&rows.some(r=>r.data.isGroupTotal)){
  note='<p class="hint">T\u1ED5ng n\xE0y c\u1ED9ng c\xE1c d\xF2ng nh\xE2n vi\xEAn. Ch\u1ECDn t\u1EEBng nh\xF3m \u0111\u1EC3 \u0111\u1ED1i chi\u1EBFu v\u1EDBi d\xF2ng t\u1ED5ng nh\xF3m \u0111\xE3 nh\u1EADp.</p>';
 }
 const options=opt('all','T\u1EA5t c\u1EA3 nh\xE2n vi\xEAn')+groups.map(g=>opt('group:'+g,'Nh\xF3m '+g)).join('')+members.map(r=>opt(r.id,r.data.name)).join('');
 return {row:result,rows:selected?[toPco(selected)]:details.map(toPco),isGroup:!selected,months,options,caption:month?month+' \xB7 '+(selected?selected.data.name:scopeLabel):'Ch\u01B0a c\xF3 d\u1EEF li\u1EC7u PCO cho k\u1EF3 n\xE0y.',note};
}
function exportPcoCsv(){
 const scope=pcoScope();
 if(!scope.rows.length){syncMessage('Ch\u01B0a c\xF3 d\u1EEF li\u1EC7u PCO \u0111\u1EC3 xu\u1EA5t.');return}
 const pctNum=v=>v==null?'':(v*100).toFixed(1)+'%';
 const rows=scope.rows.map(r=>[scope.caption.split(' \xB7 ')[0]||month,r[0],r[1]??'',r[3]??'',pctNum(r[6]),r[2]??'',r[4]??'',pctNum(r[7]),r[5]??'']);
 if(scope.isGroup&&scope.rows.length>1){
  const t=scope.row;
  rows.push([month,t[0],t[1]??'',t[3]??'',pctNum(t[6]),t[2]??'',t[4]??'',pctNum(t[7]),t[5]??'']);
 }
 commerceAdmin.csvDownload(
  'IDS_PCO_'+(month||'bao_cao')+'.csv',
  ['K\u1EF3 b\xE1o c\xE1o','DSR / Ph\u1EA1m vi','Ch\u1EC9 ti\xEAu (L)','\u0110\u1EA1t (L)','% l\xEDt','Ch\u1EC9 ti\xEAu gara','Gara \u0111\u1EA1t (\u226518L)','% gara','Ph\u1EE5 t\xF9ng (chi\u1EBFc)'],
  rows
 );
}
function investments(){return group('investment')}
function totalOf(d){return Object.values(d.matrix).flat(2).reduce((s,x)=>s+(x||0),0)}
function investmentList(){return box('H\u1EE3p \u0111\u1ED3ng \u0111\u1EA7u t\u01B0','Ti\u1EBFn \u0111\u1ED9 theo s\u1EA3n l\u01B0\u1EE3ng \u0111\xE3 ghi nh\u1EADn.',investments().map(({id,data:d})=>'<div class="statline">'+codeLink(id,nameOf(id)+' \xB7 '+id)+'<b>'+Math.round(100*totalOf(d)/(d.monthly*d.months))+'% cam k\u1EBFt</b></div>').join('')||noRows('Ch\u01B0a c\xF3 h\u1EE3p \u0111\u1ED3ng \u0111\u1EA7u t\u01B0.'))}
function investmentPanel(id){
 const d=investments().find(r=>r.id===id)?.data;if(!d)return '';
 const t=totalOf(d),commit=d.monthly*d.months;
 return box('\u0110\u1EA7u t\u01B0 v\xE0 s\u1EA3n l\u01B0\u1EE3ng cam k\u1EBFt','Ch\u1ED1t ng\xE0y '+vnDate(d.asOf),'<div class="cards">'+val('S\u1EA3n l\u01B0\u1EE3ng th\u1EF1c hi\u1EC7n',f(t)+' L','L\u0169y k\u1EBF theo b\u1EA3ng th\xE1ng')+val('\u0110\u1EBFn k\u1EF3 b\xE1o c\xE1o',d.elapsed?Math.round(100*t/(d.elapsed*d.monthly))+'%':'\u2014',f(d.elapsed*d.monthly)+' L \u0111\u1EBFn k\u1EF3')+val('To\xE0n h\u1EE3p \u0111\u1ED3ng',Math.round(100*t/commit)+'%',f(commit)+' L cam k\u1EBFt')+val('C\xF2n l\u1EA1i',f(Math.max(0,commit-t))+' L','Theo t\u1ED5ng cam k\u1EBFt')+'</div>'+field('Th\u1EDDi h\u1EA1n',vnDate(d.start)+' \u2013 '+vnDate(d.end))+field('S\u1ED1 ti\u1EC1n \u0111\u1EA7u t\u01B0',f(d.amount)+' \u0111\u1ED3ng')+field('Cam k\u1EBFt',f(d.monthly)+' L/th\xE1ng \xD7 '+f(d.months)+' th\xE1ng')+'<details id="investmentDetails"><summary>Xem s\u1EA3n l\u01B0\u1EE3ng h\u1EE3p \u0111\u1ED3ng t\u1EEBng th\xE1ng theo nh\xF3m s\u1EA3n ph\u1EA9m</summary><label>N\u0103m <select id="invYear">'+Object.keys(d.matrix).sort().reverse().map(y=>opt(y,y)).join('')+'</select></label><div id="invMatrix" class="scroll"></div></details>');
}
function bindMatrix(id){
 const sel=$('invYear');if(!sel)return;
 const data=investments().find(r=>r.id===id).data.matrix;
 function render(){const rows=data[sel.value]||[];$('invMatrix').innerHTML='<table class="table"><caption>S\u1EA3n l\u01B0\u1EE3ng th\u1EF1c hi\u1EC7n theo h\u1EE3p \u0111\u1ED3ng \xB7 '+safe(sel.value)+' (L)</caption><tr><th>Nh\xF3m</th>'+Array.from({length:12},(_,i)=>'<th>T'+(i+1)+'</th>').join('')+'<th>T\u1ED5ng</th></tr>'+rows.map((row,i)=>'<tr><td>'+['CC','TC','K'][i]+'</td>'+row.map(n=>'<td>'+f(n)+'</td>').join('')+'<td>'+f(row.reduce((s,n)=>s+(n||0),0))+'</td></tr>').join('')+'</table>'}sel.onchange=render;render();
}
function entry(r,showCustomer=true){
 const d=r.data;
 const photoSrc=d.photo?mediaUrl('/api/photo/'+encodeURIComponent(r.id)):'';
 return '<article class="entry"><strong>'+safe(d.type)+'</strong> \xB7 '+safe(stamp(d.at))+' \xB7 '+safe(repName(d.rep))+(showCustomer?' \xB7 '+codeLink(d.code,nameOf(d.code)):'')+'<p>'+safe(d.summary)+'</p>'+(d.buyStatus?'<p><small>K\u1EBFt qu\u1EA3 mua h\xE0ng trong l\u1EA7n ch\u0103m s\xF3c</small> <strong>'+safe(d.buyStatus)+'</strong>'+(d.reasonLabel?' \xB7 '+safe(d.reasonLabel):'')+'</p>':'')+(d.next?'<p><small>Ti\u1EBFp theo</small> '+safe(d.next)+(d.due?' \xB7 '+vnDate(d.due):'')+(d.done?' \xB7 \u0110\xE3 xong':' \xB7 \u0110ang theo d\xF5i')+'</p>':'')+(d.photo?'<a href="'+photoSrc+'" target="_blank" rel="noopener"><img loading="lazy" alt="\u1EA2nh gh\xE9 th\u0103m '+safe(nameOf(d.code))+'" src="'+photoSrc+'"></a>':'')+'</article>';
}
function legacy(r){return '<article class="entry"><span class="origin">H\u1ED3 s\u01A1 CRM</span> \xB7 '+safe(r[6]||'Ch\u01B0a ghi ng\xE0y')+' \xB7 '+codeLink(r[0],r[1])+'<p>'+safe([r[10],r[11]].filter(Boolean).join(' \xB7 ')||'Ch\u01B0a ghi n\u1ED9i dung li\xEAn h\u1EC7')+'</p><small>'+safe(repName(r[2]))+' \xB7 '+f(r[7])+' l\u01B0\u1EE3t trong h\u1ED3 s\u01A1</small></article>'}
function kpis(rows){return '<div class="care-kpis">'+[[rows.length,'ho\u1EA1t \u0111\u1ED9ng'],[rows.filter(r=>r.data.photo).length,'gh\xE9 c\xF3 \u1EA3nh'],[rows.filter(r=>r.data.next&&!r.data.done).length,'vi\u1EC7c c\u1EA7n theo d\xF5i']].map(([v,n])=>'<span><b>'+v+'</b> '+n+'</span>').join('')+'</div>'}
function bodCare(){
 const rows=careRows().filter(r=>crmRep==='all'||r.data.rep===crmRep);
 const historic=directory.filter(r=>(r[10]||r[11])&&(crmRep==='all'||r[2]===crmRep));
 return '<section class="box"><div class="tools"><div><h2>Ch\u0103m s\xF3c kh\xE1ch h\xE0ng</h2><p class="sub">Theo Sale \u0111ang ch\u1ECDn \xB7 Nh\u1EADt k\xFD tr\xEAn website</p></div>'+action('open-care','Xem nh\u1EADt k\xFD',crmRep)+'</div>'+(liveReady?kpis(rows):noRows(emptyState()))+(liveReady?'<p>'+action('open-proposals','\u0110\u1EC1 xu\u1EA5t m\u1EDF \u0111i\u1EC3m \xB7 Ch\u1EDD xem x\xE9t '+group('proposal').filter(r=>r.data.status==='Ch\u1EDD xem x\xE9t'&&(crmRep==='all'||r.data.rep===crmRep)).length,crmRep)+'</p>':'')+(rows.length?rows.slice(0,3).map(r=>entry(r)).join(''):noRows(emptyState()))+(historic.length?'<h3>Ph\u1EA3n h\u1ED3i trong h\u1ED3 s\u01A1 CRM</h3>'+historic.slice(0,3).map(legacy).join(''):'')+'</section>';
}
function customerCare(id){
 const rows=careRows().filter(r=>r.data.code===id),r=byCode.get(id)?.[0];
 return '<section class="box"><div class="tools"><div><h2>Nh\u1EADt k\xFD ch\u0103m s\xF3c kh\xE1ch h\xE0ng</h2><p class="sub">L\u1ECBch s\u1EED li\xEAn h\u1EC7, \u1EA3nh gh\xE9 th\u0103m v\xE0 vi\u1EC7c ti\u1EBFp theo</p></div><span class="no-print">'+action('new-care','Ghi ho\u1EA1t \u0111\u1ED9ng',id,true)+'</span></div>'+(liveReady?kpis(rows):'')+'<div class="entries">'+(rows.map(a=>entry(a,false)).join('')||noRows(emptyState()))+(r&&(r[7]||r[11])?legacy(r):'')+'</div></section>';
}
function selection(items,selected){return items.map(v=>{const [k,n]=Array.isArray(v)?v:[v,v];return '<option value="'+safe(k)+'" '+(k===selected?'selected':'')+'>'+safe(n)+'</option>'}).join('')}
function tabs(items,active,scope){return '<div class="tabs">'+items.map(([k,n])=>'<button data-tab="'+k+'" data-scope="'+scope+'" aria-pressed="'+(active===k)+'">'+safe(n)+'</button>').join('')+'</div>'}
const roleNames={root:'Admin Root',saleadmin:'Sale Admin',director:'Gi\xE1m \u0111\u1ED1c',supervisor:'Gi\xE1m s\xE1t',sale:'Sale'};
let canReviewProposals=false, workspaceRole='', authSource='', proposalStatus='all', proposalRep='all', proposalQuery='', proposalPageNo=0, proposalFiles=null;
const proposalSize=12, photoLimit=6;
const isPending=r=>r.data.status===statuses[0];
const evidence=d=>Array.isArray(d.photos)?d.photos.filter(p=>p&&p.id):[];
function proposalImage(id,photo){return mediaUrl('/api/proposals/'+encodeURIComponent(id)+'/photos/'+encodeURIComponent(photo.id))}
function proposalBadge(status){
 const key=status===statuses[1]?'approved':status===statuses[2]?'rejected':'pending';
 return '<span class="proposal-status '+key+'">'+safe(status||statuses[0])+'</span>';
}
function auditLine(label,actor){
 if(!actor?.at)return '';
 return '<li><b>'+safe(label)+'</b><span>'+[actor.by,roleNames[actor.role],stamp(actor.at)].filter(Boolean).map(safe).join(' \xB7 ')+'</span></li>';
}
function gallery(r){
 const photos=evidence(r.data);
 if(!photos.length)return '<p class="proposal-no-photo">H\u1ED3 s\u01A1 ch\u01B0a c\xF3 \u1EA3nh \u0111i\u1EC3m kinh doanh.</p>';
 return '<div class="proposal-gallery">'+photos.map((p,i)=>{
  const url=proposalImage(r.id,p);
  return '<figure><a href="'+url+'" target="_blank" rel="noopener" aria-label="M\u1EDF \u1EA3nh '+(i+1)+' c\u1EE7a '+safe(r.data.name)+' \u1EDF k\xEDch th\u01B0\u1EDBc \u0111\u1EA7y \u0111\u1EE7"><img src="'+url+'" loading="lazy" alt="\u1EA2nh '+(i+1)+' c\u1EE7a '+safe(r.data.name)+'"></a><figcaption>\u1EA2nh '+(i+1)+(p.by?' \xB7 '+safe(p.by):'')+(p.at?'<br>'+safe(stamp(p.at)):'')+'</figcaption></figure>';
 }).join('')+'</div>';
}
function proposalFilters(){
 const rows=group('proposal').filter(r=>(proposalRep==='all'||r.data.rep===proposalRep)&&matches([r.data.name,r.data.area,r.data.rep,repName(r.data.rep),r.data.contact].join(' '),proposalQuery));
 return rows.sort((a,b)=>Number(isPending(b))-Number(isPending(a))||String(b.data.created?.at||'').localeCompare(String(a.data.created?.at||''))||a.data.name.localeCompare(b.data.name,'vi'));
}
function proposalPage(){
 if(!liveReady||!canReviewProposals){$('care').innerHTML=noRows(liveReady?'T\xE0i kho\u1EA3n hi\u1EC7n t\u1EA1i ch\u01B0a c\xF3 quy\u1EC1n duy\u1EC7t \u0111\u1EC1 xu\u1EA5t.':stateFailed?'Ch\u01B0a t\u1EA3i \u0111\u01B0\u1EE3c \u0111\u1EC1 xu\u1EA5t m\u1EDF \u0111i\u1EC3m.':'\u0110ang t\u1EA3i \u0111\u1EC1 xu\u1EA5t m\u1EDF \u0111i\u1EC3m\u2026');return}
 $('care').innerHTML='<div class="bar"><div><p class="eyebrow">'+safe(roleNames[workspaceRole])+'</p><h1>Duy\u1EC7t \u0111\u1EC1 xu\u1EA5t m\u1EDF \u0111i\u1EC3m</h1><p class="sub">Xem th\xF4ng tin v\xE0 \u1EA3nh c\u1EEDa h\xE0ng tr\u01B0\u1EDBc khi ghi nh\u1EADn quy\u1EBFt \u0111\u1ECBnh.</p></div></div><section class="box" id="proposalQueue"></section>';
 mountProposalQueue();
}
function mountProposalQueue(){
 $('proposalQueue').innerHTML='<div class="tools proposal-tools"><label>T\xECm \u0111i\u1EC3m kinh doanh<input type="search" id="proposalSearch" placeholder="T\xEAn \u0111i\u1EC3m, \u0111\u1ECBa ch\u1EC9 ho\u1EB7c ng\u01B0\u1EDDi li\xEAn h\u1EC7" value="'+safe(proposalQuery)+'"></label><label>Sale ph\u1EE5 tr\xE1ch<select id="proposalRep">'+selection([['all','T\u1EA5t c\u1EA3 Sale'],...repOptions()],proposalRep)+'</select></label>'+(adminWorkspace&&isAdmin?action('new-proposal','Th\xEAm \u0111\u1EC1 xu\u1EA5t','',true):'')+'</div><div class="proposal-filters" id="proposalStatuses" aria-label="L\u1ECDc theo tr\u1EA1ng th\xE1i"></div><div id="proposalRows"></div>';
 $('proposalSearch').oninput=e=>{proposalQuery=e.target.value;proposalPageNo=0;renderProposals()};
 $('proposalRep').onchange=e=>{proposalRep=e.target.value;proposalPageNo=0;renderProposals()};
 renderProposals();
}
function renderProposals(){
 const rows=proposalFilters(), visible=rows.filter(r=>proposalStatus==='all'||r.data.status===proposalStatus);
 $('proposalStatuses').innerHTML=[['all','T\u1EA5t c\u1EA3'],...statuses.map(s=>[s,s])].map(([k,label])=>'<button type="button" data-proposal-status="'+safe(k)+'" aria-pressed="'+(proposalStatus===k)+'">'+safe(label)+' <span>'+rows.filter(r=>k==='all'||r.data.status===k).length+'</span></button>').join('');
 const pages=Math.max(1,Math.ceil(visible.length/proposalSize));
 proposalPageNo=Math.min(proposalPageNo,pages-1);
 const start=proposalPageNo*proposalSize;
 $('proposalRows').innerHTML=visible.length?'<ul class="proposal-list">'+visible.slice(start,start+proposalSize).map(r=>{
  const d=r.data,photos=evidence(d);
  const thumb=photos.length?'<img loading="lazy" alt="" src="'+proposalImage(r.id,photos[0])+'">':'<span>Ch\u01B0a c\xF3 \u1EA3nh</span>';
  return '<li><div class="proposal-thumb">'+thumb+'</div><div class="proposal-info">'+proposalBadge(d.status)+'<h3>'+safe(d.name)+'</h3><p>'+safe(d.area)+'</p><p class="proposal-byline">'+safe([d.rep,repName(d.rep)].filter(Boolean).join(' \xB7 '))+' \xB7 '+photos.length+' \u1EA3nh</p></div>'+action('view-proposal',isPending(r)&&canReviewProposals?'Xem v\xE0 duy\u1EC7t':'Xem h\u1ED3 s\u01A1',r.id)+'</li>';
 }).join('')+'</ul>'+(pages>1?'<div class="pager"><span>Trang '+(proposalPageNo+1)+' / '+pages+'</span><div><button data-proposal-page="-1" '+(!start?'disabled':'')+'>Tr\u01B0\u1EDBc</button><button data-proposal-page="1" '+(proposalPageNo+1>=pages?'disabled':'')+'>Sau</button></div></div>':''):'<p class="proposal-empty">'+(group('proposal').length?'Kh\xF4ng c\xF3 \u0111\u1EC1 xu\u1EA5t ph\xF9 h\u1EE3p v\u1EDBi b\u1ED9 l\u1ECDc.':'Ch\u01B0a c\xF3 \u0111\u1EC1 xu\u1EA5t m\u1EDF \u0111i\u1EC3m.')+'</p>';
}
function proposalFileFields(){
 return '<div class="wide proposal-picker"><h3>\u1EA2nh \u0111i\u1EC3m kinh doanh</h3><label for="proposalImages">Ch\u1ECDn \u1EA3nh ho\u1EB7c ch\u1EE5p \u1EA3nh c\u1EEDa h\xE0ng</label><input id="proposalImages" type="file" accept="image/*" multiple><p class="hint" id="photoHint"></p><div id="photoDrafts"></div><p id="photoPickStatus" role="status"></p></div>';
}
function clearProposalFiles(){
 const selection=proposalFiles;proposalFiles=null;
 if(selection)selection.items.forEach(item=>URL.revokeObjectURL(item.url));
}
async function prepareProposalPhoto(file){
 const [blob]=await window.IDSProposalPhotos.prepare([file],1);
 return {blob,url:URL.createObjectURL(blob)};
}
function mountProposalFiles(existing){
 clearProposalFiles();
 const state={items:[],limit:photoLimit-existing,busy:false};
 proposalFiles=state;const input=$('proposalImages'),status=$('photoPickStatus'),drafts=$('photoDrafts');
 function paint(){
  input.disabled=state.busy||state.items.length>=state.limit;
  $('photoHint').textContent=existing+' \u1EA3nh \u0111\xE3 l\u01B0u \xB7 '+state.items.length+' \u1EA3nh m\u1EDBi \xB7 t\u1ED1i \u0111a '+photoLimit+' \u1EA3nh m\u1ED7i \u0111\u1EC1 xu\u1EA5t.';
  drafts.innerHTML=state.items.map((p,i)=>'<div><img alt="\u1EA2nh m\u1EDBi '+(i+1)+'" src="'+p.url+'"><button type="button" data-remove-photo="'+i+'" '+(state.busy?'disabled':'')+' aria-label="B\u1ECF \u1EA3nh m\u1EDBi '+(i+1)+'">B\u1ECF \u1EA3nh</button></div>').join('');
 }
 drafts.onclick=e=>{
  const b=e.target.closest('[data-remove-photo]');if(!b||state.busy)return;
  const [item]=state.items.splice(Number(b.dataset.removePhoto),1);if(item)URL.revokeObjectURL(item.url);status.textContent='';paint();
 };
 input.onchange=async()=>{
  const files=Array.from(input.files);input.value='';status.textContent='';
  if(files.length+state.items.length>state.limit){status.textContent='C\xF3 th\u1EC3 th\xEAm t\u1ED1i \u0111a '+(state.limit-state.items.length)+' \u1EA3nh n\u1EEFa. Vui l\xF2ng ch\u1ECDn l\u1EA1i.';return}
  state.busy=true;paint();status.textContent='\u0110ang chu\u1EA9n b\u1ECB \u1EA3nh\u2026';
  try{
   for(const f of files){
    const item=await prepareProposalPhoto(f);
    if(proposalFiles!==state){URL.revokeObjectURL(item.url);return}state.items.push(item);
   }
   status.textContent='\u1EA2nh \u0111\xE3 s\u1EB5n s\xE0ng \u0111\u1EC3 l\u01B0u.';
  }catch(err){status.textContent=err.message}
  finally{state.busy=false;if(proposalFiles===state)paint()}
 };paint();
}
function upsertProposal(row){records=records.filter(r=>r.kind!=='proposal'||r.id!==row.id);records.push(row)}
function proposalDecision(r){
 const d=r.data;
 if(!isPending(r)){
  return '<section class="proposal-block"><h3>K\u1EBFt qu\u1EA3 x\xE9t duy\u1EC7t</h3>'+proposalBadge(d.status)+(d.review?.note?'<p>'+safe(d.review.note)+'</p>':'')+'</section>';
 }
 if(!canReviewProposals)return '';
 return '<section class="proposal-block"><h3>Quy\u1EBFt \u0111\u1ECBnh x\xE9t duy\u1EC7t</h3><label class="proposal-note">Nh\u1EADn x\xE9t x\xE9t duy\u1EC7t<textarea maxlength="3000" id="reviewNote" placeholder="Ghi r\xF5 l\xFD do n\u1EBFu t\u1EEB ch\u1ED1i"></textarea></label><div class="proposal-actions">'+action('review-reject','T\u1EEB ch\u1ED1i \u0111\u1EC1 xu\u1EA5t',r.id)+action('review-approve','Duy\u1EC7t m\u1EDF \u0111i\u1EC3m',r.id,true)+'</div></section>';
}
function viewProposal(id){
 const r=saved('proposal',id);if(!r||!liveReady)return;
 const d=r.data,canEdit=isAdmin&&adminWorkspace&&isPending(r),dialog=$('editor');
 const audit=[auditLine('T\u1EA1o \u0111\u1EC1 xu\u1EA5t',d.created),auditLine('C\u1EADp nh\u1EADt h\u1ED3 s\u01A1',d.updated),auditLine('X\xE9t duy\u1EC7t',d.review)].filter(Boolean);
 const actions=(canEdit?action('edit-proposal','Ch\u1EC9nh s\u1EEDa th\xF4ng tin',r.id):'')+(isAdmin&&isPending(r)&&evidence(d).length<photoLimit?action('append-photo','B\u1ED5 sung \u1EA3nh',r.id):'');
 dialog.innerHTML='<div class="proposal-detail"><div class="form-head"><div>'+proposalBadge(d.status)+'<h2 id="editor-title">'+safe(d.name)+'</h2></div><button type="button" data-close>\u0110\xF3ng</button></div><div class="proposal-content"><dl><dt>\u0110\u1ECBa ch\u1EC9 / khu v\u1EF1c</dt><dd>'+safe(d.area)+'</dd><dt>Sale ph\u1EE5 tr\xE1ch</dt><dd>'+safe([d.rep,repName(d.rep)].filter(Boolean).join(' \xB7 '))+'</dd><dt>Ng\u01B0\u1EDDi / s\u1ED1 li\xEAn h\u1EC7</dt><dd>'+safe(d.contact||'Ch\u01B0a ghi nh\u1EADn')+'</dd></dl><section class="proposal-block"><h3>L\xFD do \u0111\u1EC1 xu\u1EA5t</h3><p>'+safe(d.reason)+'</p></section><section class="proposal-block"><h3>\u1EA2nh \u0111i\u1EC3m kinh doanh ('+evidence(d).length+')</h3>'+gallery(r)+(actions?'<div class="proposal-actions">'+actions+'</div>':'')+'</section>'+proposalDecision(r)+(audit.length?'<section class="proposal-block"><h3>L\u1ECBch s\u1EED h\u1ED3 s\u01A1</h3><ul class="proposal-audit">'+audit.join('')+'</ul></section>':'')+'<p id="formError" class="form-error" role="alert"></p></div></div>';
 if(!dialog.open)dialog.showModal();
}
async function submitDecision(id,status){
 const r=saved('proposal',id);if(!r||!canReviewProposals||!isPending(r))return;
 const note=$('reviewNote').value.trim();
 if(status===statuses[2]&&!note){formError('Nh\u1EADp l\xFD do t\u1EEB ch\u1ED1i \u0111\u1EC3 Sale c\xF3 th\u1EC3 theo d\xF5i.');$('reviewNote').focus();return}
 const panel=$('editor');if(panel.dataset.sending)return;
 if(!window.confirm((status===statuses[1]?'Duy\u1EC7t m\u1EDF \u0111i\u1EC3m ':'T\u1EEB ch\u1ED1i m\u1EDF \u0111i\u1EC3m ')+r.data.name+'?'))return;
 panel.dataset.sending='yes';const buttons=[...panel.querySelectorAll('button')];buttons.forEach(b=>b.disabled=true);formError('');
 try{
  const result=await api('/api/proposals/'+encodeURIComponent(id)+'/review',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({version:r.version,status,note})});
  upsertProposal(result.row);panel.close();dashboard();route();syncMessage(status+' \xB7 '+r.data.name+'.');
 }catch(err){showProposalError(err,id)}
 finally{delete panel.dataset.sending;buttons.forEach(b=>b.disabled=false)}
}
function showProposalError(err,id){
 formError(err.message);
 if(err.status===409&&$('formError'))$('formError').insertAdjacentHTML('beforeend',' '+action('refresh-proposal','T\u1EA3i l\u1EA1i h\u1ED3 s\u01A1',id));
}
function appendProposalPhotos(id){
 const r=saved('proposal',id);if(!r||!isAdmin||!isPending(r)||evidence(r.data).length>=photoLimit)return;
 const form=editorShell('B\u1ED5 sung \u1EA3nh \xB7 '+r.data.name,proposalFileFields(),'L\u01B0u \u1EA3nh');
 mountProposalFiles(evidence(r.data).length);
 form.onsubmit=async e=>{
  e.preventDefault();const state=proposalFiles;if(!state||state.busy){formError('Ch\u1EDD \u1EA3nh chu\u1EA9n b\u1ECB xong tr\u01B0\u1EDBc khi l\u01B0u.');return}
  if(!state.items.length){formError('Ch\u1ECDn \xEDt nh\u1EA5t m\u1ED9t \u1EA3nh \u0111\u1EC3 b\u1ED5 sung.');return}
  if(form.dataset.sending)return;form.dataset.sending='yes';const submit=$('submitRecord');submit.disabled=true;formError('');
  const body=new FormData();body.set('version',String(r.version));for(const p of state.items)body.append('photo',p.blob,'diem-kinh-doanh.jpg');
  try{
   const result=await api('/api/proposals/'+encodeURIComponent(r.id)+'/photos',{method:'POST',body});
   upsertProposal(result.row);clearProposalFiles();dashboard();route();viewProposal(id);syncMessage('\u0110\xE3 b\u1ED5 sung \u1EA3nh \u0111i\u1EC3m kinh doanh.');
  }catch(err){showProposalError(err,id)}finally{delete form.dataset.sending;submit.disabled=false}
 };
}

function carePage(){
 $('care').innerHTML='<div class="bar"><div><p class="eyebrow">'+safe(roleNames[workspaceRole]||'B\xE1o c\xE1o')+'</p><h1>Ch\u0103m s\xF3c kh\xE1ch h\xE0ng</h1></div><div class="actions">'+action('new-proposal','\u0110\u1EC1 xu\u1EA5t m\u1EDF \u0111i\u1EC3m')+action('new-care','Ghi ho\u1EA1t \u0111\u1ED9ng','',true)+'</div></div>'+tabs([['care','Nh\u1EADt k\xFD'],['legacy','Li\xEAn h\u1EC7 trong h\u1ED3 s\u01A1 CRM']],careTab,'care')+'<section class="box"><div class="tools"><input id="careSearch" aria-label="T\xECm t\xEAn ho\u1EB7c m\xE3 kh\xE1ch" placeholder="T\xECm t\xEAn ho\u1EB7c m\xE3 kh\xE1ch" value="'+safe(textFilter)+'"><div class="filters"><label>Sale <select id="careRep">'+selection([['all','T\u1EA5t c\u1EA3'],...repOptions()],repFilter)+'</select></label>'+(careTab==='care'?'<label>Ho\u1EA1t \u0111\u1ED9ng <select id="careType">'+selection([['all','T\u1EA5t c\u1EA3'],...kinds],kindFilter)+'</select></label>':'')+'</div></div><div id="careList"></div></section>';
 $('careSearch').oninput=e=>{textFilter=e.target.value;renderCareList()};$('careRep').onchange=e=>{repFilter=e.target.value;renderCareList()};if($('careType'))$('careType').onchange=e=>{kindFilter=e.target.value;renderCareList()};renderCareList();
}
function renderCareList(){
 let body;
 if(careTab==='legacy'){
  const rows=directory.filter(r=>(r[7]||r[11])&&(repFilter==='all'||r[2]===repFilter)&&matches(r[0]+' '+r[1],textFilter));
  body='<p>'+rows.length+' h\u1ED3 s\u01A1 c\xF3 li\xEAn h\u1EC7</p><div class="entries">'+rows.map(legacy).join('')+'</div>';
 }else{
  const rows=careRows().filter(r=>(repFilter==='all'||r.data.rep===repFilter)&&(kindFilter==='all'||r.data.type===kindFilter)&&matches(r.data.code+' '+nameOf(r.data.code),textFilter));
  body=kpis(rows)+'<div class="entries">'+(rows.map(r=>entry(r)).join('')||noRows('Ch\u01B0a c\xF3 ho\u1EA1t \u0111\u1ED9ng ph\xF9 h\u1EE3p.'))+'</div>';
  if(!rows.length && kindFilter==='all'){
   const recent=directory.filter(r=>(r[10]||r[11])&&(repFilter==='all'||r[2]===repFilter)&&matches(r[0]+' '+r[1],textFilter))
     .sort((a,b)=>isoDate(b[6]).localeCompare(isoDate(a[6]))).slice(0,3);
   if(recent.length)body+='<section class="crm-preview"><h2>Ph\u1EA3n h\u1ED3i t\u1EEB h\u1ED3 s\u01A1 CRM</h2>'+recent.map(legacy).join('')+'<button class="link" data-tab="legacy" data-scope="care">Xem li\xEAn h\u1EC7 trong h\u1ED3 s\u01A1 CRM</button></section>';
  }
 }
 $('careList').innerHTML=liveReady||careTab==='legacy'?body:noRows(emptyState());
}
function adminRecords(){switch(adminTab){case 'customer':return customerRecords();case 'investment':return investments();case 'pco':return pcoRecords();case 'care':return careRows();default:return group(adminTab)}}
function adminPage(){
 if(!liveReady||!isAdmin){$('admin').innerHTML=noRows(liveReady?'Trang n\xE0y d\xE0nh cho Sale Admin v\xE0 Admin Root.':stateFailed?'Ch\u01B0a t\u1EA3i \u0111\u01B0\u1EE3c d\u1EEF li\u1EC7u qu\u1EA3n tr\u1ECB.':'\u0110ang t\u1EA3i d\u1EEF li\u1EC7u qu\u1EA3n tr\u1ECB\u2026');return}
 if(['purchases','debts','reasons'].includes(adminTab)){commerceAdmin.mount(adminTab);return}
 if(adminTab==='proposal'){
  $('admin').innerHTML='<div class="bar"><div><p class="eyebrow">'+safe(roleNames[workspaceRole])+'</p><h1>\u0110\u1EC1 xu\u1EA5t m\u1EDF \u0111i\u1EC3m</h1><p class="sub">Qu\u1EA3n l\xFD h\u1ED3 s\u01A1 m\u1EDF \u0111i\u1EC3m v\xE0 b\u1ED5 sung \u1EA3nh c\u1EEDa h\xE0ng.</p></div></div>'+tabs(Object.entries(labels),adminTab,'admin')+'<section class="box" id="proposalQueue"></section>';mountProposalQueue();return;
 }
 const emptyStarter = adminTab==='customer' && customerRecords().length===0
  ? '<div class="aside-note" style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin:0 0 14px"><span>Danh m\u1EE5c kh\xE1ch h\xE0ng \u0111ang tr\u1ED1ng. B\u1EA1n c\xF3 th\u1EC3 nh\u1EADp t\u1EC7p CSV kh\xE1ch h\xE0ng th\u1EF1c t\u1EBF ho\u1EB7c n\u1EA1p nhanh b\u1ED9 d\u1EEF li\u1EC7u m\u1EABu IDS (kh\xE1ch h\xE0ng, h\xF3a \u0111\u01A1n d\u1EA7u & ph\u1EE5 t\xF9ng, c\xF4ng n\u1EE3, PCO, h\u1EE3p \u0111\u1ED3ng \u0111\u1EA7u t\u01B0) \u0111\u1EC3 ki\u1EC3m tra quy tr\xECnh.</span>'+action('bootstrap-sample','N\u1EA1p d\u1EEF li\u1EC7u m\u1EABu IDS')+'</div>'
  : '';
 const extraActions = (adminTab==='customer'?action('import','Nh\u1EADp CSV')+' ':'') +
  (adminTab==='pco'?action('sync-pco','T\u1ED5ng h\u1EE3p PCO t\u1EEB giao d\u1ECBch')+' ':'');
 $('admin').innerHTML='<div class="bar"><div><p class="eyebrow">'+safe(roleNames[workspaceRole])+'</p><h1>Qu\u1EA3n tr\u1ECB d\u1EEF li\u1EC7u</h1></div></div>'+tabs(Object.entries(labels),adminTab,'admin')+'<section class="box">'+emptyStarter+'<div class="tools"><input id="adminSearch" aria-label="T\xECm trong danh m\u1EE5c" placeholder="T\xECm theo m\xE3, t\xEAn ho\u1EB7c Sale" value="'+safe(adminSearch)+'"><div class="actions">'+extraActions+action('new-'+adminTab,'Th\xEAm '+labels[adminTab].toLowerCase(),'',true)+'</div></div><div id="adminTable"></div></section>';
 $('adminSearch').oninput=e=>{adminSearch=e.target.value;adminPageNo=0;adminList()};adminList();
}
function adminList(){
 const rows=adminRecords().map(r=>{const d=r.data;let a,b,c;
 switch(adminTab){
 case 'customer':a=r.id;b=d.name;c=[d.area,repName(d.rep)].filter(Boolean).join(' \xB7 ');break;
 case 'care':a=d.code;b=nameOf(d.code);c=[d.type,stamp(d.at),repName(d.rep)].join(' \xB7 ');break;
 case 'proposal':a=d.status;b=d.name;c=d.area+' \xB7 '+repName(d.rep);break;
 case 'investment':a=d.code;b=nameOf(d.code);c=vnDate(d.start)+' \u2013 '+vnDate(d.end);break;
 case 'pco':a=d.month;b=d.name;c=f(d.actual)+' L \xB7 '+f(d.points)+' gara'+(d.parts!=null?' \xB7 '+f(d.parts)+' ph\u1EE5 t\xF9ng':'');break;
 }return {r,a,b,c}}).filter(x=>matches([x.a,x.b,x.c].join(' '),adminSearch));
 const start=adminPageNo*15;
 $('adminTable').innerHTML='<div class="scroll"><table class="table admin-table"><thead><tr><th>'+({pco:'K\u1EF3',proposal:'Tr\u1EA1ng th\xE1i'}[adminTab]||'M\xE3 kh\xE1ch')+'</th><th>'+ (adminTab==='pco'?'DSR / Nh\xF3m':'T\xEAn kh\xE1ch h\xE0ng')+'</th><th>Chi ti\u1EBFt</th><th></th></tr></thead><tbody>'+rows.slice(start,start+15).map(({r,a,b,c})=>'<tr><td>'+safe(a)+'</td><td class="wrap">'+safe(b)+'</td><td class="wrap">'+safe(c)+'</td><td>'+action('edit-'+adminTab,'Ch\u1EC9nh s\u1EEDa',r.id)+'</td></tr>').join('')+(rows.length?'':'<tr><td colspan="4" class="empty-row">Kh\xF4ng c\xF3 b\u1EA3n ghi ph\xF9 h\u1EE3p.</td></tr>')+'</tbody></table></div><div class="pager"><span>'+(rows.length?start+1:0)+'\u2013'+Math.min(start+15,rows.length)+' / '+rows.length+'</span><div><button data-page="-1" '+(!start?'disabled':'')+'>Tr\u01B0\u1EDBc</button><button data-page="1" '+(start+15>=rows.length?'disabled':'')+'>Sau</button></div></div>';
}
function openSyncPco(){
 if(!adminWorkspace||!isAdmin||!liveReady)return;
 const defaultMonth=month||localDay().slice(0,7);
 const form=editorShell('T\u1ED5ng h\u1EE3p PCO t\u1EEB giao d\u1ECBch mua h\xE0ng',
  input('month','Th\xE1ng c\u1EA7n t\u1ED5ng h\u1EE3p',defaultMonth,'month','required')+
  input('groupName','T\xEAn nh\xF3m b\xE1o c\xE1o','\u0110\u1ED9i kinh doanh IDS','text','required maxlength="180"')+
  '<p class="wide hint">H\u1EC7 th\u1ED1ng t\u1EF1 \u0111\u1ED9ng c\u1ED9ng Ch\u1EC9 ti\xEAu (L) v\xE0 s\u1ED1 l\u01B0\u1EE3ng kh\xE1ch t\u1EEB danh m\u1EE5c kh\xE1ch h\xE0ng, t\xEDnh S\u1EA3n l\u01B0\u1EE3ng \u0111\u1EA1t (L), s\u1ED1 Gara \u0111\u1EA1t \u2265 18 L v\xE0 s\u1ED1 Ph\u1EE5 t\xF9ng (chi\u1EBFc) t\u1EEB l\u1ECBch s\u1EED h\xF3a \u0111\u01A1n mua h\xE0ng trong th\xE1ng cho t\u1EEBng m\xE3 Sale v\xE0 d\xF2ng T\u1ED5ng nh\xF3m.</p>',
  'T\u1ED5ng h\u1EE3p PCO');
 form.onsubmit=async e=>{
  e.preventDefault();if(form.dataset.sending)return;
  form.dataset.sending='yes';$('submitRecord').disabled=true;formError('');
  try{
   const body={month:form.elements.month.value,groupName:form.elements.groupName.value.trim()};
   const res=await api('/api/commerce/pco/sync',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
   records=records.filter(r=>!(r.kind==='pco'&&r.data.month===res.month));
   records.push(...res.rows);
   month=res.month;dsr='all';
   $('editor').close();dashboard();adminPage();
   syncMessage('\u0110\xE3 t\u1ED5ng h\u1EE3p PCO k\u1EF3 '+res.month+' cho '+res.count+' m\xE3 Sale.');
  }catch(err){formError(err.message)}
  finally{delete form.dataset.sending;if($('submitRecord'))$('submitRecord').disabled=false}
 };
}
async function runBootstrapSample(){
 if(!adminWorkspace||!isAdmin||!liveReady)return;
 if(!window.confirm('N\u1EA1p b\u1ED9 d\u1EEF li\u1EC7u m\u1EABu IDS (8 kh\xE1ch h\xE0ng, h\xF3a \u0111\u01A1n d\u1EA7u & ph\u1EE5 t\xF9ng, c\xF4ng n\u1EE3, PCO 3 k\u1EF3, h\u1EE3p \u0111\u1ED3ng \u0111\u1EA7u t\u01B0 v\xE0 \u0111\u1EC1 xu\u1EA5t m\u1EDF \u0111i\u1EC3m)?'))return;
 try{
  const res=await api('/api/bootstrap-sample',{method:'POST',headers:{'Content-Type':'application/json'},body:'{}'});
  await loadState();
  syncMessage('\u0110\xE3 n\u1EA1p d\u1EEF li\u1EC7u m\u1EABu IDS: '+res.customers+' kh\xE1ch h\xE0ng, '+res.purchases+' d\xF2ng h\xF3a \u0111\u01A1n, '+res.debts+' ch\u1EE9ng t\u1EEB c\xF4ng n\u1EE3.');
 }catch(err){syncMessage(err.message,true)}
}
function openChangePassword(){
 const form=editorShell('\u0110\u1ED5i m\u1EADt kh\u1EA9u \u0111\u0103ng nh\u1EADp',
  input('currentPassword','M\u1EADt kh\u1EA9u hi\u1EC7n t\u1EA1i','','password','required minlength="1" maxlength="128" autocomplete="current-password"')+
  input('newPassword','M\u1EADt kh\u1EA9u m\u1EDBi (\xEDt nh\u1EA5t 8 k\xFD t\u1EF1)','','password','required minlength="8" maxlength="128" autocomplete="new-password"')+
  input('confirmPassword','Nh\u1EADp l\u1EA1i m\u1EADt kh\u1EA9u m\u1EDBi','','password','required minlength="8" maxlength="128" autocomplete="new-password"'),
  'C\u1EADp nh\u1EADt m\u1EADt kh\u1EA9u');
 form.onsubmit=async e=>{
  e.preventDefault();if(form.dataset.sending)return;
  const currentPassword=form.elements.currentPassword.value;
  const newPassword=form.elements.newPassword.value;
  const confirmPassword=form.elements.confirmPassword.value;
  if(newPassword!==confirmPassword){formError('M\u1EADt kh\u1EA9u nh\u1EADp l\u1EA1i ch\u01B0a kh\u1EDBp.');return}
  form.dataset.sending='yes';$('submitRecord').disabled=true;formError('');
  try{
   const res=await api('/api/auth/password',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({currentPassword,newPassword})});
   if(res.token){try{sessionStorage.setItem('ids-crm-auth-token',res.token)}catch{}}
   $('editor').close();syncMessage('\u0110\xE3 c\u1EADp nh\u1EADt m\u1EADt kh\u1EA9u \u0111\u0103ng nh\u1EADp.');
  }catch(err){formError(err.message)}
  finally{delete form.dataset.sending;if($('submitRecord'))$('submitRecord').disabled=false}
 };
}
function input(key,label,value='',type='text',attrs=''){
 return '<label>'+safe(label)+'<input name="'+key+'" type="'+type+'" value="'+safe(value??'')+'" '+attrs+'></label>';
}
function selectField(key,label,options,value='',attrs=''){
 return '<label>'+safe(label)+'<select name="'+key+'" '+attrs+'>'+selection(options,value)+'</select></label>';
}
function area(key,label,value='',required=false){return '<label class="wide">'+safe(label)+'<textarea name="'+key+'" maxlength="3000" '+(required?'required':'')+'>'+safe(value)+'</textarea></label>'}
function qty(key,label,value,attr=''){
 const step=['contacts','months','elapsed'].includes(key)?'1':'any';
 return input(key,label,value,'number','min="0" max="1000000000000" step="'+step+'" '+attr);
}
function customerPicker(id,fixed){
 return input('code','M\xE3 kh\xE1ch h\xE0ng',id,'text','inputmode="numeric" list="customerChoices" required pattern="[0-9]{10}" maxlength="10" '+(fixed?'readonly':''))+'<datalist id="customerChoices">'+customerRecords().map(r=>opt(r.id,r.data.name)).join('')+'</datalist>';
}
function repPicker(rep){
 return input('rep','M\xE3 Sale ph\u1EE5 tr\xE1ch',rep,'text','required maxlength="40" pattern="[A-Za-z0-9_\\\\-]{1,40}" list="repChoices" autocomplete="off"')+'<datalist id="repChoices">'+repOptions().map(([code,name])=>opt(code,name)).join('')+'</datalist>';
}
function cameraPanel(d){
 return '<div class="wide photo-area" id="cameraArea" '+(d.type==='Gh\xE9 th\u0103m'?'':'hidden')+'><h3>\u1EA2nh gh\xE9 th\u0103m t\u1EA1i \u0111i\u1EC3m</h3>'+(d.photo?'<p>\u1EA2nh \u0111\xE3 g\u1EAFn v\u1EDBi l\u01B0\u1EE3t gh\xE9 n\xE0y.</p>':'<p class="hint">Ch\u1EE5p \u1EA3nh t\u1EA1i \u0111i\u1EC3m tr\u01B0\u1EDBc khi l\u01B0u l\u01B0\u1EE3t gh\xE9.</p><video id="video" playsinline autoplay muted hidden></video><img id="still" alt="\u1EA2nh v\u1EEBa ch\u1EE5p" hidden><div class="tools"><button type="button" id="startCam">M\u1EDF camera</button><button type="button" id="snap" hidden>Ch\u1EE5p \u1EA3nh</button></div>')+'</div>';
}
function stopCamera(){formSession++;if(stream){stream.getTracks().forEach(t=>t.stop());stream=null}captured=null}
function formError(text){const el=$('formError');if(el)el.textContent=text}
function wireCamera(){
 const start=$('startCam');if(!start)return;
 start.onclick=async()=>{
  stopCamera();const session=formSession;formError('');
  const video=$('video');$('still').hidden=true;start.disabled=true;
  try{
   if(!navigator.mediaDevices?.getUserMedia)throw Error('unavailable');
   const cam=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:{ideal:'environment'},width:{ideal:1280}}});
   if(session!==formSession){cam.getTracks().forEach(t=>t.stop());return}
   stream=cam;video.srcObject=cam;video.hidden=false;await video.play();
   $('snap').hidden=false;
  }catch(e){if(session===formSession)formError('Ch\u01B0a m\u1EDF \u0111\u01B0\u1EE3c camera. Ki\u1EC3m tra quy\u1EC1n Camera c\u1EE7a tr\xECnh duy\u1EC7t r\u1ED3i th\u1EED l\u1EA1i.')}
  finally{start.disabled=false}
 };
 $('snap').onclick=async()=>{
  const v=$('video');if(!v.videoWidth){formError('Camera \u0111ang kh\u1EDFi \u0111\u1ED9ng. Vui l\xF2ng ch\u1EE5p l\u1EA1i.');return}
  const session=formSession,canvas=document.createElement('canvas');
  const scale=Math.min(1,1280/v.videoWidth,1280/v.videoHeight);canvas.width=Math.round(v.videoWidth*scale);canvas.height=Math.round(v.videoHeight*scale);
  canvas.getContext('2d').drawImage(v,0,0,canvas.width,canvas.height);
  const photo=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',0.82));
  if(session!==formSession)return;
  stopCamera();captured=photo;
  if(!photo){formError('Ch\u01B0a ch\u1EE5p \u0111\u01B0\u1EE3c \u1EA3nh. Vui l\xF2ng th\u1EED l\u1EA1i.');return}
  v.srcObject=null;v.hidden=true;$('still').src=canvas.toDataURL('image/jpeg',0.82);$('still').hidden=false;$('snap').hidden=true;start.textContent='Ch\u1EE5p l\u1EA1i';formError('');
 };
}
const numberKeys=new Set(['contacts','target','actual','liters','garages','points','parts','amount','monthly','months','elapsed']);
function editorShell(title,fields,cta='L\u01B0u'){
 $('editor').innerHTML='<form id="recordForm"><div class="form-head"><h2 id="editor-title">'+safe(title)+'</h2><button type="button" data-close aria-label="\u0110\xF3ng">\u0110\xF3ng</button></div><div class="form-grid">'+fields+'</div><p class="form-error" role="alert" id="formError"></p><div class="form-actions"><button type="button" data-close>H\u1EE7y</button><button class="act" id="submitRecord">'+safe(cta)+'</button></div></form>';
 if(!$('editor').open)$('editor').showModal();return $('recordForm');
}
function editRecord(kind,id,create,preset){
 if(!liveReady){syncMessage('Ch\u01B0a t\u1EA3i \u0111\u01B0\u1EE3c d\u1EEF li\u1EC7u. H\xE3y t\u1EA3i l\u1EA1i \u0111\u1EC3 ti\u1EBFp t\u1EE5c.',true);return}
 if(!adminWorkspace||!isAdmin)return;
 const list=kind==='customer'?customerRecords():kind==='pco'?pcoRecords():kind==='investment'?investments():group(kind);
 const r=create?null:list.find(x=>x.id===id);if(!create&&!r)return;
 if(kind==='proposal'&&r&&!isPending(r))return;
 const d=r?.data||{},version=r?.version||0;
 const recordId=create?crypto.randomUUID():id;
 const customerId=d.code||preset||'';
 const defaultRep=d.rep||byCode.get(customerId)?.[0][2]||'';
 let fields='',matrix;
 switch(kind){
 case 'customer':fields=input('code','M\xE3 kh\xE1ch h\xE0ng',create?'':id,'text','required pattern="[0-9]{10}" maxlength="10" inputmode="numeric" '+(create?'':'readonly'))+input('name','T\xEAn kh\xE1ch h\xE0ng',d.name,'text','required maxlength="180"')+repPicker(d.rep)+input('area','Khu v\u1EF1c',d.area)+input('segment','Lo\u1EA1i h\xECnh kinh doanh',d.segment)+selectField('status','Tr\u1EA1ng th\xE1i mua',[['','Ch\u01B0a ph\xE2n lo\u1EA1i'],'\u0110\xE3 mua','Ch\u01B0a mua'],d.status)+input('lastBuy','Ng\xE0y mua g\u1EA7n nh\u1EA5t',d.lastBuy,'date')+input('lastContact','Ng\xE0y li\xEAn h\u1EC7 trong h\u1ED3 s\u01A1',d.lastContact,'date')+qty('contacts','L\u01B0\u1EE3t li\xEAn h\u1EC7 trong h\u1ED3 s\u01A1',d.contacts??0,'required')+qty('target','Ch\u1EC9 ti\xEAu (L)',d.target)+qty('actual','Th\u1EF1c \u0111\u1EA1t (L)',d.actual)+area('feedback','Ph\u1EA3n h\u1ED3i c\u1EE7a kh\xE1ch',d.feedback);break;
 case 'care':{
 const when=d.at?new Date(d.at):new Date();
 const time=new Date(when.getTime()+7*3600000).toISOString().slice(0,16);
 fields=customerPicker(customerId,!!r||!!preset)+repPicker(defaultRep)+selectField('type','Ho\u1EA1t \u0111\u1ED9ng',kinds,d.type||kinds[0],r?'disabled':'')+input('at','Th\u1EDDi \u0111i\u1EC3m (gi\u1EDD Vi\u1EC7t Nam)',time,'datetime-local','required')+cameraPanel(d)+commerceAdmin.outcomeFields(d,create)+area('summary','N\u1ED9i dung trao \u0111\u1ED5i v\xE0 k\u1EBFt qu\u1EA3',d.summary,true)+input('next','Vi\u1EC7c ti\u1EBFp theo',d.next)+input('due','H\u1EA1n theo d\xF5i',d.due,'date')+selectField('done','Ti\u1EBFn \u0111\u1ED9 vi\u1EC7c ti\u1EBFp theo',[['false','\u0110ang theo d\xF5i'],['true','\u0110\xE3 xong']],String(d.done||false));break;
 }
 case 'proposal':fields=input('name','T\xEAn \u0111i\u1EC3m \u0111\u1EC1 xu\u1EA5t',d.name,'text','required')+input('area','\u0110\u1ECBa ch\u1EC9 / khu v\u1EF1c',d.area,'text','required')+repPicker(d.rep)+input('contact','Ng\u01B0\u1EDDi / s\u1ED1 li\xEAn h\u1EC7',d.contact)+area('reason','L\xFD do \u0111\u1EC1 xu\u1EA5t v\xE0 nhu c\u1EA7u c\u1EE7a \u0111i\u1EC3m',d.reason,true)+(create?proposalFileFields():'');break;
 case 'pco':fields=input('month','Th\xE1ng b\xE1o c\xE1o',d.month||month||localDay().slice(0,7),'month','required')+input('name','T\xEAn d\xF2ng b\xE1o c\xE1o',d.name,'text','required')+input('groupName','T\xEAn nh\xF3m (n\u1EBFu c\xF3)',d.groupName,'text','maxlength="180"')+selectField('isGroupTotal','Lo\u1EA1i d\xF2ng',[['false','Nh\xE2n vi\xEAn'],['true','T\u1ED5ng nh\xF3m']],String(d.isGroupTotal||false))+qty('liters','Ch\u1EC9 ti\xEAu s\u1EA3n l\u01B0\u1EE3ng (L)',d.liters)+qty('actual','S\u1EA3n l\u01B0\u1EE3ng \u0111\u1EA1t (L)',d.actual)+qty('garages','Ch\u1EC9 ti\xEAu gara',d.garages)+qty('points','Gara \u0111\u1EA1t',d.points)+qty('parts','Ph\u1EE5 t\xF9ng (chi\u1EBFc)',d.parts);break;
 case 'investment':
 matrix=JSON.parse(JSON.stringify(d.matrix||{}));
 fields=customerPicker(customerId,!!r)+input('start','Ng\xE0y b\u1EAFt \u0111\u1EA7u',d.start,'date','required')+input('end','Ng\xE0y k\u1EBFt th\xFAc',d.end,'date','required')+input('asOf','Ng\xE0y ch\u1ED1t b\xE1o c\xE1o',d.asOf||localDay(),'date','required')+qty('amount','\u0110\u1EA7u t\u01B0 (\u0111\u1ED3ng)',d.amount)+qty('monthly','Cam k\u1EBFt m\u1ED7i th\xE1ng (L)',d.monthly,'required')+qty('months','S\u1ED1 th\xE1ng h\u1EE3p \u0111\u1ED3ng',d.months,'required')+qty('elapsed','S\u1ED1 th\xE1ng \u0111\u1EBFn k\u1EF3',d.elapsed??0,'required')+'<div class="wide"><h3>S\u1EA3n l\u01B0\u1EE3ng theo nh\xF3m (L)</h3><div class="tools"><label>N\u0103m <input id="matrixYear" type="number" min="1900" max="2200" value="'+(Object.keys(matrix).sort().at(-1)||localDay().slice(0,4))+'"></label><button type="button" id="openYear">M\u1EDF b\u1EA3ng n\u0103m</button></div><div id="matrixEdit" class="matrix-edit"></div></div>';break;
 }
 const form=editorShell((create?'Th\xEAm ':'Ch\u1EC9nh s\u1EEDa ')+labels[kind].toLowerCase(),fields);
 if(kind==='proposal'&&create)mountProposalFiles(0);
 if(kind==='care'){
  commerceAdmin.bindOutcome(form,d);
  const toggle=()=>{const visit=form.elements.type.value==='Gh\xE9 th\u0103m';$('cameraArea').hidden=!visit;form.elements.at.readOnly=visit;if(!visit)stopCamera()};
  toggle();form.elements.type.onchange=toggle;
  form.elements.code.onchange=()=>{const row=byCode.get(form.elements.code.value)?.[0];if(row)form.elements.rep.value=row[2]};
  wireCamera();
 }
 if(kind==='investment'){
  function openYear(){
   const y=$('matrixYear').value;if(!/^\\d{4}$/.test(y))return;
   if(!matrix[y])matrix[y]=Array.from({length:3},()=>Array(12).fill(null));
   $('matrixEdit').innerHTML='<table><thead><tr><th>Nh\xF3m</th>'+Array.from({length:12},(_,i)=>'<th>T'+(i+1)+'</th>').join('')+'</tr></thead><tbody>'+matrix[y].map((row,i)=>'<tr><th>'+['CC','TC','K'][i]+'</th>'+row.map((v,j)=>'<td><input aria-label="'+['CC','TC','K'][i]+' T'+(j+1)+'" type="number" min="0" step="any" data-cell="'+i+','+j+'" value="'+(v??'')+'"></td>').join('')+'</tr>').join('')+'</tbody></table>';
   $('matrixEdit').oninput=e=>{if(!e.target.dataset.cell)return;const [i,j]=e.target.dataset.cell.split(',');matrix[y][i][j]=e.target.value===''?null:e.target.valueAsNumber};
  }
  $('openYear').onclick=openYear;openYear();
 }
 let sending=false;
 form.onsubmit=async event=>{
  event.preventDefault();if(sending)return;
  const data=Object.fromEntries(new FormData(form));
  for(const key of Object.keys(data))if(numberKeys.has(key))data[key]=data[key]===''?null:Number(data[key]);
  let key=recordId;
  if(kind==='customer'){key=data.code;delete data.code}
  if(kind==='care'){if(!data.buyStatus)delete data.buyStatus;if(data.buyStatus==='\u0110\xE3 mua')data.reasonId=''}
  if(kind==='investment'){data.matrix=matrix;key=data.code}
  if(kind==='proposal'){
   if(proposalFiles?.busy){formError('Ch\u1EDD \u1EA3nh chu\u1EA9n b\u1ECB xong tr\u01B0\u1EDBc khi l\u01B0u.');return}
   data.status=statuses[0];
  }
  if(kind==='pco'){
   data.isGroupTotal=data.isGroupTotal==='true';data.groupName=data.groupName.trim();
   if(data.isGroupTotal&&!data.groupName){formError('Nh\u1EADp t\xEAn nh\xF3m cho d\xF2ng t\u1ED5ng nh\xF3m.');return}
  }
  if(kind==='care'){
   data.type=form.elements.type.value;data.done=data.done==='true';
   data.at=data.type==='Gh\xE9 th\u0103m'?(d.at||new Date().toISOString()):new Date(data.at+':00+07:00').toISOString();
   if(data.type==='Gh\xE9 th\u0103m'&&!d.photo&&!captured){formError('Vui l\xF2ng m\u1EDF camera v\xE0 ch\u1EE5p \u1EA3nh t\u1EA1i \u0111i\u1EC3m tr\u01B0\u1EDBc khi l\u01B0u.');return}
   if(data.due&&!data.next.trim()){formError('Nh\u1EADp vi\u1EC7c ti\u1EBFp theo cho ng\xE0y h\u1EB9n \u0111\xE3 ch\u1ECDn.');return}
  }
  sending=true;$('submitRecord').disabled=true;formError('');
  try{
   const payload={id:key,kind,version,create,data};let options;
   if(kind==='care'&&captured){const fd=new FormData();fd.set('record',JSON.stringify(payload));fd.set('photo',captured,'visit.jpg');options={method:'POST',body:fd}}
   else if(kind==='proposal'&&create&&proposalFiles?.items.length){
    const fd=new FormData();fd.set('record',JSON.stringify(payload));for(const p of proposalFiles.items)fd.append('photo',p.blob,'diem-kinh-doanh.jpg');options={method:'POST',body:fd};
   }else options={method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)};
   const result=await api('/api/save',options);
   records=records.filter(r=>r.kind!==kind||r.id!==key);records.push(result.row);
   if(kind==='pco'){month=data.month;dsr=data.isGroupTotal?'group:'+data.groupName:key}
   if(kind==='care'){careTab='care';kindFilter='all';repFilter='all';textFilter=''}
   if(kind===adminTab){adminSearch=kind==='customer'?key:'';adminPageNo=0}
   if(kind==='proposal'){proposalStatus='all';proposalRep='all';proposalQuery='';proposalPageNo=0;clearProposalFiles()}
   $('editor').close();updateDirectory();dashboard();route();syncMessage('\u0110\xE3 l\u01B0u '+labels[kind].toLowerCase()+'.');
  }catch(error){if(kind==='proposal'&&!create)showProposalError(error,key);else formError(error.message)}
  finally{sending=false;if($('submitRecord'))$('submitRecord').disabled=false}
 };
}
async function api(url,opts={}){
 let res;try{res=await fetch(url,{...opts,cache:'no-store'})}catch{throw Error('Ch\u01B0a k\u1EBFt n\u1ED1i \u0111\u01B0\u1EE3c m\xE1y ch\u1EE7. Ki\u1EC3m tra m\u1EA1ng r\u1ED3i th\u1EED l\u1EA1i.')}
 if(res.status===401&&!document.documentElement.dataset.demo){location.replace('/login');throw Error('Phi\xEAn \u0111\u0103ng nh\u1EADp \u0111\xE3 h\u1EBFt h\u1EA1n.');}
 let result;try{result=await res.json()}catch{throw Error('Phi\xEAn \u0111\u0103ng nh\u1EADp ho\u1EB7c k\u1EBFt n\u1ED1i \u0111\xE3 gi\xE1n \u0111o\u1EA1n. Vui l\xF2ng t\u1EA3i l\u1EA1i trang.')}
 if(!res.ok){const error=Error(result.error||'Ch\u01B0a ho\xE0n t\u1EA5t y\xEAu c\u1EA7u.');error.status=res.status;error.result=result;throw error}return result;
}
function syncMessage(message,retry=false){$('sync').innerHTML=safe(message)+(retry?' '+action('reload','T\u1EA3i l\u1EA1i d\u1EEF li\u1EC7u'):'')}
async function loadState(){
 try{
  const result=await api('/api/state');
  records=result.rows;isAdmin=result.admin;workspaceRole=result.role;authSource=result.authSource||'';
  canReviewProposals=!!result.canReview;liveReady=true;stateFailed=false;
  if($('startup'))$('startup').hidden=true;
  if(typeof syncWorkspaceNavigation==='function')syncWorkspaceNavigation(result);
  updateDirectory();dashboard();route();syncMessage('');
 }catch(error){
  liveReady=false;stateFailed=true;isAdmin=false;canReviewProposals=false;records=[];
  if($('startup'))$('startup').hidden=true;
  dashboard();route();syncMessage(error.message,true);
 }
}
function parseCsv(text){
 const raw=text.replace(/^\\uFEFF/,'').replace(/\\r\\n/g,'\\n');const sep=raw.split('\\n')[0].includes(';')?';':',';
 const out=[];let row=[],cell='',quoted=false;
 for(let i=0;i<raw.length;i++){const c=raw[i];if(c==='"'){if(quoted&&raw[i+1]==='"'){cell+='"';i++}else quoted=!quoted}
 else if(c===sep&&!quoted){row.push(cell.trim());cell=''}else if(c==='\\n'&&!quoted){row.push(cell.trim());if(row.some(Boolean))out.push(row);row=[];cell=''}else cell+=c}
 if(quoted)throw Error('T\u1EC7p CSV c\xF3 d\u1EA5u ngo\u1EB7c k\xE9p ch\u01B0a \u0111\xF3ng.');row.push(cell.trim());if(row.some(Boolean))out.push(row);return out;
}
function importCustomers(){
 if(!adminWorkspace||!isAdmin||!liveReady)return;
 const header='ma_khach,ten_khach,ma_sale,khu_vuc,loai_hinh';
 const form=editorShell('Nh\u1EADp kh\xE1ch h\xE0ng t\u1EEB CSV','<div class="wide"><p>Th\xEAm t\u1ED1i \u0111a 200 kh\xE1ch m\u1EDBi m\u1ED7i l\u1EA7n. D\xF9ng m\xE3 kh\xE1ch 10 ch\u1EEF s\u1ED1. M\xE3 Sale g\u1ED3m t\u1ED1i \u0111a 40 k\xFD t\u1EF1 ch\u1EEF kh\xF4ng d\u1EA5u, s\u1ED1, d\u1EA5u g\u1EA1ch ngang ho\u1EB7c g\u1EA1ch d\u01B0\u1EDBi.</p><a download="IDS_khach_hang_mau.csv" href="data:text/csv;charset=utf-8,'+encodeURIComponent('\\uFEFF'+header+'\\r\\n')+'">T\u1EA3i m\u1EABu CSV</a></div><label class="wide">T\u1EC7p CSV (UTF-8)<input required name="csv" type="file" accept=".csv,text/csv"></label><p class="wide hint">M\xE3 Sale hi\u1EC7n c\xF3 \xB7 '+safe(repOptions().map(x=>x[0]).join(', ')||'Ch\u01B0a c\xF3 m\xE3')+'</p>','Nh\u1EADp danh s\xE1ch');
 form.onsubmit=async e=>{e.preventDefault();$('submitRecord').disabled=true;formError('');
 try{
 const data=parseCsv(await form.elements.csv.files[0].text());
 if(data.shift()?.join(',')!==header)throw Error('H\xE0ng ti\xEAu \u0111\u1EC1 ch\u01B0a kh\u1EDBp m\u1EABu CSV.');
 if(!data.length||data.length>200)throw Error('M\u1ED7i l\u1EA7n c\u1EA7n t\u1EEB 1 \u0111\u1EBFn 200 kh\xE1ch.');
 const ids=new Set(customerRecords().map(r=>r.id));
 const rows=data.map((row,i)=>{const [id,name,rep,area,segment]=row;
 if(row.length!==5||!/^\\d{10}$/.test(id)||!name||!repPattern.test(rep)||ids.has(id))throw Error('D\xF2ng '+(i+2)+' c\xF3 m\xE3 tr\xF9ng, thi\u1EBFu t\xEAn ho\u1EB7c sai m\xE3 kh\xE1ch / m\xE3 Sale.');ids.add(id);return {id,data:{name,rep,area,segment,status:'',feedback:'',lastBuy:'',lastContact:'',contacts:0,target:null,actual:null}}});
 await api('/api/import',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(rows)});
 records.push(...rows.map(r=>({...r,kind:'customer',version:1})));$('editor').close();updateDirectory();dashboard();adminPage();syncMessage('\u0110\xE3 nh\u1EADp '+rows.length+' kh\xE1ch h\xE0ng.');
 }catch(err){formError(err.message)}finally{if($('submitRecord'))$('submitRecord').disabled=false}};
}
$('editor').addEventListener('close',()=>{stopCamera();if(!$('editor').open)clearProposalFiles()});
$('editor').addEventListener('cancel',e=>{if($('editor').dataset.sending||$('recordForm')?.dataset.sending)e.preventDefault()});
document.addEventListener('click',e=>{
 const t=e.target.closest('button');if(!t)return;
 if(t.hasAttribute('data-close')){if(!$('editor').dataset.sending&&!$('recordForm')?.dataset.sending)$('editor').close();return}
 if(t.hasAttribute('data-export-pco')){exportPcoCsv();return}
 if(t.id==='changePwdBtn'){openChangePassword();return}
 if(t.dataset.proposalStatus){proposalStatus=t.dataset.proposalStatus;proposalPageNo=0;renderProposals();return}
 if(t.dataset.proposalPage){proposalPageNo+=Number(t.dataset.proposalPage);renderProposals();return}
 if(t.dataset.scope==='admin'&&adminWorkspace){navigate('#data/'+t.dataset.tab);return}
 if(t.dataset.scope==='care'){careTab=t.dataset.tab;carePage();return}
 if(t.dataset.page){adminPageNo+=Number(t.dataset.page);adminList();return}
 const a=t.dataset.action;if(!a)return;
 if(a==='open-care'){repFilter=t.dataset.id||'all';textFilter='';careTab='care';kindFilter='all';navigate('#care')}
 else if(a==='open-proposals'){proposalRep=t.dataset.id||'all';proposalQuery='';proposalStatus=statuses[0];proposalPageNo=0;navigate('#proposals')}
 else if(a==='view-proposal')viewProposal(t.dataset.id);
 else if(a==='review-reject'||a==='review-approve')submitDecision(t.dataset.id,a==='review-approve'?statuses[1]:statuses[2]);
 else if(a==='append-photo')appendProposalPhotos(t.dataset.id);
 else if(a==='refresh-proposal'){const id=t.dataset.id;loadState().then(()=>{if(liveReady)viewProposal(id)})}
 else if(a==='reload')loadState();else if(a==='import')importCustomers();
 else if(a==='sync-pco')openSyncPco();
 else if(a==='bootstrap-sample')runBootstrapSample();
 else if(a.startsWith('new-'))editRecord(a.slice(4),'',true,t.dataset.id);else if(a.startsWith('edit-'))editRecord(a.slice(5),t.dataset.id,false);
});
`;var Ea=`// Shared by the Sale form and the proposal review workspace.
window.IDSProposalPhotos = (() => {
  const maxPhotos = 6;
  const maxBytes = 2000000;
  const maxSide = 1920;

  async function prepareOne(source) {
    if (!(source instanceof Blob) || !source.size) {
      throw new Error('T\u1EC7p \u1EA3nh tr\u1ED1ng. Vui l\xF2ng ch\u1ECDn l\u1EA1i \u1EA3nh.');
    }
    const picture = new Image();
    const url = URL.createObjectURL(source);
    const canvas = document.createElement('canvas');
    try {
      await new Promise((resolve, reject) => {
        picture.onload = resolve;
        picture.onerror = () => reject(new Error('Thi\u1EBFt b\u1ECB kh\xF4ng \u0111\u1ECDc \u0111\u01B0\u1EE3c \u1EA3nh n\xE0y. H\xE3y ch\u1ECDn \u1EA3nh JPEG, PNG ho\u1EB7c WebP.'));
        picture.src = url;
      });
      if (!picture.naturalWidth || !picture.naturalHeight) throw new Error('\u1EA2nh kh\xF4ng c\xF3 k\xEDch th\u01B0\u1EDBc h\u1EE3p l\u1EC7.');
      let scale = Math.min(1, maxSide / Math.max(picture.naturalWidth, picture.naturalHeight));
      for (let attempt = 0; attempt < 4; attempt++) {
        canvas.width = Math.max(1, Math.round(picture.naturalWidth * scale));
        canvas.height = Math.max(1, Math.round(picture.naturalHeight * scale));
        const context = canvas.getContext('2d');
        if (!context) throw new Error('Ch\u01B0a x\u1EED l\xFD \u0111\u01B0\u1EE3c \u1EA3nh. Vui l\xF2ng ch\u1ECDn l\u1EA1i \u1EA3nh ho\u1EB7c t\u1EA3i l\u1EA1i trang.');
        context.fillStyle = '#fff';
        context.fillRect(0, 0, canvas.width, canvas.height);
        context.drawImage(picture, 0, 0, canvas.width, canvas.height);
        const jpeg = await new Promise(resolve => canvas.toBlob(resolve, 'image/jpeg', 0.86));
        if (jpeg && jpeg.type === 'image/jpeg' && jpeg.size > 0 && jpeg.size <= maxBytes) {
          const stem = (source.name || 'anh-mo-diem').replace(/\\.[^.]+$/, '') || 'anh-mo-diem';
          return new File([jpeg], stem + '.jpg', {type: 'image/jpeg'});
        }
        scale *= 0.72;
      }
      throw new Error('Kh\xF4ng th\u1EC3 t\u1EA1o \u1EA3nh JPEG d\u01B0\u1EDBi 2 MB. Vui l\xF2ng ch\u1ECDn \u1EA3nh c\xF3 k\xEDch th\u01B0\u1EDBc nh\u1ECF h\u01A1n.');
    } finally {
      picture.onload = picture.onerror = null;
      URL.revokeObjectURL(url);
      canvas.width = canvas.height = 0;
    }
  }

  async function prepare(files, remaining = maxPhotos) {
    const selection = Array.from(files || []);
    if (selection.length > Math.min(maxPhotos, Math.max(0, remaining))) {
      throw new Error('M\u1ED7i \u0111\u1EC1 xu\u1EA5t c\xF3 t\u1ED1i \u0111a 6 \u1EA3nh. H\xE3y gi\u1EA3m s\u1ED1 \u1EA3nh \u0111\xE3 ch\u1ECDn.');
    }
    const output = [];
    for (const file of selection) output.push(await prepareOne(file));
    return output;
  }
  return {prepare};
})();
`;var _a=`[hidden] { display: none !important; }

:root {
  --ink: #17332f;
  --teal: #09634f;
  --pale: #e9f4ef;
  --muted: #506862;
  --line: #d5e2dc;
  --canvas: #f1f5f3;
  --nav: #103b35;
  font-size: 100%;
}
body { line-height: 1.5; }
body:has(dialog[open]) { overflow: hidden; }
h1, h2, h3, .field b, .statline, .bar, .entry { overflow-wrap: anywhere; }
button, input, select, textarea { max-width: 100%; }
button, select, input:not([type=file]) { min-height: 42px; }
input, select, textarea { font-size: 1rem; }
button, .portal-link {
  border-radius: 8px;
  font-size: .9rem;
  line-height: 1.3;
}
button { border-color: #a9beb4; }
button.act { background-color: var(--teal); color: white; border-color: var(--teal); }
:where(button, a, input, select, textarea, summary):focus-visible {
  outline: 3px solid #c38625;
  outline-offset: 2px;
}
.skip:focus { color: var(--ink); }

header {
  background: var(--nav);
  border-bottom: 3px solid #7eba9c;
}
.headin {
  display: flex;
  flex-wrap: wrap;
  gap: .875rem;
  min-height: 68px;
  padding: 0 clamp(1rem, 3vw, 2.5rem);
}
.headin .brand { flex: none; font-size: 2.05rem; }
.brandname {
  display: block;
  max-width: 17rem;
  padding-left: .9rem;
  font-size: .9rem;
  font-weight: 600;
  line-height: 1.25;
}
.headin nav {
  min-width: 0;
  width: auto;
  align-self: stretch;
  align-items: center;
  gap: .25rem;
  margin: 0 0 0 auto;
}
.headin nav a {
  justify-content: center;
  min-height: 42px;
  padding: .55rem .8rem;
  border: 0;
  border-radius: 7px;
  color: #e0eee8;
  font-size: .9rem;
  text-align: center;
  line-height: 1.25;
}
.headin nav a[aria-current=page] {
  background: #e1f2e9;
  color: #104832;
}
.portal-link {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  min-height: 42px;
  padding: .55rem .875rem;
  border: 1px solid #84aaa0;
  color: white;
  text-decoration: none;
  font-weight: 650;
}
#workLink { margin-left: auto; }
body:has(#admin:not([hidden])) header { background: #223c3a; border-color: #92afa7; }
.role { display: none; }

.workspace {
  width: 100%;
  max-width: 1280px;
  min-width: 0;
  padding: clamp(1rem, 2vw, 1.75rem) clamp(1rem, 3vw, 2.5rem) 2.5rem;
}
.view { min-width: 0; padding-top: 1rem; }
.bar, .tools, .filters, .actions, .tabs, .picker, .form-head, .form-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: .65rem;
  min-width: 0;
}
.bar, .tools, .form-head { justify-content: space-between; }
.bar { margin: .2rem 0 1.2rem; gap: 1rem; }
.bar > :first-child { min-width: 0; }
.bar .actions, .tools .actions { gap: .5rem; }
.bar h1 { font-size: clamp(1.7rem, 3.4vw, 2.5rem); }
.eyebrow {
  font-size: .77rem;
  color: var(--teal);
  letter-spacing: .08em;
  margin-bottom: .3rem;
}
h2 { font-size: clamp(1.13rem, 2vw, 1.4rem); }
h3 { font-size: 1.02rem; }
.sub, .hint, .control, .field, .statline, .metas > span { font-size: .91rem; }
#lookup { flex-wrap: wrap; border-radius: 12px; }
#searchForm, .searchbox, .trycodes { min-width: 0; }
#lookup .searchbox input { max-width: 100%; }
.trycodes { flex-wrap: wrap; }
.tabs {
  gap: .35rem;
  border-bottom: 1px solid var(--line);
  margin: 0 0 1rem;
  padding-bottom: .6rem;
}
.tabs button {
  border: 1px solid transparent;
  border-radius: 8px;
  color: var(--muted);
  padding: .55rem .9rem;
  background: transparent;
}
.tabs button[aria-pressed=true] {
  color: #074b38;
  background: #dfede5;
  border-color: #abc9b7;
}
.box {
  padding: clamp(1rem, 2vw, 1.5rem);
  border-radius: 14px;
  box-shadow: 0 2px 5px rgb(29 58 48 / 4%);
}
.view > .box, .view > .twocol, .view > .threesections { margin-top: 1rem; }
.box > .tools:first-child { margin-top: 0; }
.sectiontop {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  margin-bottom: 1rem;
  gap: .85rem 1.25rem;
}
.sectiontop > *, .tools > *, .filters > *, .statline > *, .field > * { min-width: 0; }
.tools { margin: .9rem 0; }
#care > .box > .tools:first-child,
#admin > .box > .tools:first-child {
  padding-bottom: 1rem;
  border-bottom: 1px solid var(--line);
}
.tools > input { flex: 1 1 13rem; min-width: 0; max-width: 24rem; }
.filters label, .control {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: .4rem;
  color: var(--muted);
  font-size: .89rem;
  font-weight: 600;
}
.filters select, .control select { max-width: min(100%, 15rem); font-size: 1rem; }
.picker { margin: .75rem 0; }
.twocol { grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr); }
.card { min-width: 0; padding: .85rem 1rem; }
.card .label, .card .small { font-size: .84rem; }
.big { font-size: clamp(1.55rem, 2.5vw, 2.1rem); }
.care-kpis {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: .65rem;
  margin: 1rem 0;
}
.care-kpis span {
  min-width: 0;
  padding: .7rem .9rem;
  border: 1px solid #d5e4db;
  border-radius: 9px;
  background: #f4f8f5;
  color: #335749;
  font-size: .88rem;
  font-weight: 550;
}
.care-kpis b { margin-right: .3rem; color: var(--teal); font-size: 1.4rem; }
.entry {
  border-top: 1px solid var(--line);
  padding: .8rem 0;
  font-size: .95rem;
  line-height: 1.5;
}
.entry p { margin: .25rem 0; white-space: pre-wrap; }
.entry small { color: var(--muted); font-size: .85rem; }
.entry a:has(img) { display: inline-block; margin-top: .4rem; }
.entry img {
  display: block;
  width: 112px; height: 84px; object-fit: cover; border-radius: 8px;
}
.entry .tag { margin-left: .4rem; }
.entries { max-height: 37rem; overflow-y: auto; }
.origin { color: var(--teal); font-weight: 650; }
.crm-preview { margin-top: 1.2rem; }
.crm-preview h3, .box > h3 { margin: .95rem 0 .5rem; }
.sync, .form-error { overflow-wrap: anywhere; }
.sync:not(:empty) {
  padding: .65rem .9rem;
  border: 1px solid #c9ded1;
  border-radius: 8px;
  background: #eaf4ee;
}
.sync:empty, .form-error:empty { display: none; }
.sync button { margin-left: .4rem; }
.scroll, .matrix-edit {
  max-width: 100%;
  min-width: 0;
  overflow-x: auto;
  overscroll-behavior-inline: contain;
  -webkit-overflow-scrolling: touch;
}
.table { font-size: .9rem; }
.table td, .table th { padding: .6rem .65rem; }
.table th { color: #3e5950; font-size: .82rem; font-weight: 650; }
.table td.wrap { min-width: 9rem; white-space: normal; overflow-wrap: anywhere; }
.table tr:last-child td { border-bottom: 1px solid var(--line); }
.table .link, .link { min-height: auto; text-align: left; white-space: normal; }
.admin-table { min-width: 550px; }
.admin-table :is(th, td):last-child { text-align: right; }
.admin-table td button {
  padding: .35rem .7rem;
  border: 1px solid var(--line);
  border-radius: 7px;
  white-space: nowrap;
  font-size: .875rem;
  text-decoration: none;
  background: #fff;
}
.pager { flex-wrap: wrap; margin-top: .85rem; font-size: .9rem; }
.pager button { padding: .4rem .8rem; }
.field { grid-template-columns: minmax(0, 40%) minmax(0, 1fr); }
summary { font-size: .95rem; line-height: 1.5; padding: .25rem 0; }
.foot { font-size: .8rem; }

dialog {
  width: min(44rem, calc(100% - 2rem));
  max-height: calc(100vh - 2rem);
  max-height: calc(100dvh - 2rem);
  margin: auto;
  padding: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  border: 1px solid #bed0c5;
  border-radius: 15px;
  color: var(--ink);
  box-shadow: 0 16px 64px rgb(19 45 36 / 24%);
}
dialog::backdrop { background: rgb(16 40 35 / 57%); }
dialog form { margin: 0; min-width: 0; padding: 0 1.4rem; }
.form-head, .form-actions { position: sticky; z-index: 1; background: white; }
.form-head { top: 0; flex-wrap: nowrap; padding: 1rem 0; border-bottom: 1px solid var(--line); }
.form-head h2 { margin: 0; }
.form-actions { bottom: 0; justify-content: flex-end; padding: .85rem 0; border-top: 1px solid var(--line); }
.form-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: .95rem 1rem;
  margin: 1.2rem 0;
}
.form-grid > *, .form-grid label { min-width: 0; }
.form-grid label {
  display: grid;
  align-content: start;
  gap: .35rem;
  font-weight: 600;
  font-size: .9rem;
}
.form-grid :is(input, select, textarea, video, img) {
  width: 100%;
  min-width: 0;
  font-size: 1rem;
}
.form-grid textarea {
  min-height: 5rem; resize: vertical;
  padding: .6rem .7rem;
  border: 1px solid #9eb5af;
  border-radius: 7px;
  color: var(--ink);
  font-family: inherit;
}
.form-grid :is(input[readonly], select:disabled) { background: #f2f5f3; }
.wide { grid-column: 1 / -1; }
.form-error {
  color: #922c22; padding: .6rem .8rem; background: #fff1ed; border-radius: 6px;
}
.photo-area { padding: 1rem; border: 1px solid var(--line); border-radius: 9px; }
.photo-area :is(video, img) {
  display: block;
  margin: .65rem auto 0;
  max-height: 220px;
  object-fit: contain;
  background: #edf4ef;
}
.matrix-edit table { border-collapse: collapse; }
.matrix-edit td, .matrix-edit th { padding: .25rem; font-size: .85rem; }
.matrix-edit td input { width: 5rem; }

@media (max-width: 920px) {
  .headin { gap: .6rem .85rem; padding-block: .65rem; }
  .headin #workNav {
    order: 3;
    flex: 0 0 100%;
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    margin: 0;
    padding-top: .35rem;
    border-top: 1px solid #477065;
  }
  #navAdmin { margin-left: auto; }
  .bar { align-items: flex-start; }
  .twocol { grid-template-columns: minmax(0, 1fr); }
  .picker { flex-wrap: wrap; }
}

@media (max-width: 680px) {
  .workspace { padding: .75rem .75rem 1.5rem; }
  .headin { gap: .4rem .65rem; min-height: 0; padding: .55rem .75rem; }
  .headin .brand { font-size: 1.65rem; }
  .brandname { flex: 1 1 4rem; font-size: .84rem; padding-left: .65rem; }
  .portal-link { min-height: 40px; padding: .48rem .65rem; font-size: .85rem; }
  .headin nav a { padding: .45rem .25rem; font-size: .85rem; }
  .bar { gap: .65rem; }
  .bar .actions, .tools .actions { flex-wrap: wrap; justify-content: flex-start; }
  .bar h1 { line-height: 1.15; }
  .box { border-radius: 11px; padding: .9rem; }
  .tabs { gap: .2rem; }
  .tabs button { font-size: .88rem; padding: .4rem .65rem; }
  #lookup { display: block; }
  #searchForm { display: block; }
  .searchbox { display: flex; margin-top: .3rem; }
  .searchbox input { flex: 1 1 0; min-width: 0; }
  .trycodes { margin-top: .3rem; }
  .tools > input { flex-basis: 100%; max-width: 100%; }
  .tools > .filters, .sectiontop > .filters {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 8rem), 1fr));
    gap: .5rem;
    width: 100%;
  }
  .filters label { display: grid; gap: .25rem; }
  .filters select, .control select { max-width: 100%; min-width: 0; width: 100%; }
  .sectiontop > .control { flex-wrap: wrap; max-width: 100%; }
  .cards, .mini { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .card { padding: .75rem; }
  .care-kpis { gap: .35rem; }
  .care-kpis span { font-size: .82rem; padding: .6rem .45rem; line-height: 1.35; }
  .care-kpis b { display: block; margin: 0 0 .2rem; font-size: 1.3rem; }
  .threesections { grid-template-columns: minmax(0, 1fr); }
  .threesections > .box:last-child:nth-child(odd) { grid-column: auto; }
  .table td, .table th { padding: .5rem; }
  .admin-table :is(th, td):last-child {
    position: sticky; right: 0; background-color: white; box-shadow: -1px 0 0 var(--line);
  }
  .admin-table th:last-child { background: #f4f7f5; }
  .entries { max-height: none; }
  .foot { flex-wrap: wrap; gap: .35rem 1rem; }
  dialog { width: calc(100% - 1rem); max-height: calc(100dvh - 1rem); }
  dialog form { padding: 0 .9rem; }
  .form-grid { grid-template-columns: minmax(0, 1fr); }
}

@media (hover: hover) {
  .headin :is(nav a, .portal-link):hover { background: #29574c; color: white; }
  .headin nav a[aria-current=page]:hover { color: #104832; background: #d2ebdc; }
  .tabs button:hover { background: #e8efe9; }
  .table tbody tr:hover { background: #f7faf8; }
}

@media print {
  header, dialog, .sync, .tabs, .form-actions, .no-print,
  .filters, .tools > :is(input, button), .entries button:not(.link) { display: none !important; }
  body, .workspace, .view { background: white; padding: 0; }
  .view[hidden] { display: none !important; }
  .box, .card { box-shadow: none; border-radius: 0; }
  .box { padding: .6rem; break-inside: auto; }
  .entry, .card, .care-kpis { break-inside: avoid; }
  .scroll, .matrix-edit, .entries { max-height: none; overflow: visible; }
  .table { min-width: 0; font-size: 9pt; }
  .table td, .table th { padding: 3px; white-space: normal; }
  .table th { font-size: 8.5pt; }
  .table button { min-height: 0; padding: 0; }
  .view > .twocol { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .care-kpis { margin: .5rem 0; }
}

/* Shared workspace shell and responsive navigation. */
@media screen {
  :root {
    --ink: #163931;
    --teal: #05644e;
    --pale: #e6f3ea;
    --muted: #47645b;
    --line: #d2e0d8;
    --canvas: #f4f7f3;
    --nav: #123e34;
  }
  body { font-family: Inter, "Segoe UI", Arial, sans-serif; }
  header {
    background: var(--nav);
    border-bottom: 0;
    color: white;
  }
  .headin { min-height: 76px; gap: 1rem; }
  .headin .brand { color: #fff; letter-spacing: -.07em; }
  .brand-block {
    display: grid;
    align-content: center;
    gap: .09rem;
    padding-left: 1rem;
    border-left: 1px solid #709085;
    line-height: 1.25;
  }
  .brandline { font-size: .73rem; font-weight: 600; color: #d1e3d7; }
  .brand-block .brandname {
    display: block;
    padding: 0;
    border: 0;
    color: #fff;
    font-size: .99rem;
  }
  .headin nav a {
    min-height: 44px;
    font-weight: 600;
    color: #e5f0e8;
  }
  .headin nav a[aria-current=page] {
    background: #e0f0d7;
    color: #103d30;
  }
  .portal-link {
    min-height: 44px;
    color: white;
    border-color: #8ca89c;
  }
  .workspace { padding-bottom: clamp(2rem, 6vw, 5rem); }
  .view { padding-top: .6rem; }
  .bar {
    padding-block: .15rem .45rem;
    margin: 0 0 1.2rem;
  }
  .bar h1, .noresults h1 {
    font-size: clamp(1.85rem, 3.5vw, 2.85rem);
    letter-spacing: -.045em;
    line-height: 1.17;
  }
  .eyebrow { font-size: .8rem; letter-spacing: .055em; }
  .box {
    box-shadow: 0 3px 13px rgb(31 57 44 / 4%);
    border-color: var(--line);
  }
  .report-nav,
  .tabs {
    display: flex;
    min-width: 0;
    gap: .28rem;
    padding: .35rem;
    margin: 0 0 1rem;
    align-items: center;
    flex-wrap: wrap;
    width: fit-content;
    max-width: 100%;
    background: #e7eee8;
    border: 1px solid #d4e0d6;
    border-radius: 11px;
  }
  .tabs button,
  .report-nav button {
    min-height: 44px;
    padding: .55rem .9rem;
    color: #39564b;
    border: 1px solid transparent;
    background: transparent;
    font-size: .92rem;
    font-weight: 650;
  }
  .tabs button[aria-pressed=true] {
    background: white;
    color: #0b503b;
    border-color: #bdd1c2;
    box-shadow: 0 1px 3px rgb(14 56 38 / 10%);
  }
  .report-nav { background: transparent; padding: 0; border: 0; gap: .45rem; }
  .report-nav button { color: var(--teal); background: white; border-color: var(--line); }
  .report-section { margin-top: 1rem; }
  :is(.report-section, #directoryBox, #pcoReport) { scroll-margin-top: 1rem; }
  .cards { gap: .8rem; }
  .cards .card, .care-kpis span {
    background: #f4f8f4;
    border-color: #d4e2d8;
    border-radius: 10px;
  }
  .cards .card:first-child, .care-kpis span:first-child {
    background: #e6f3e8;
    border-color: #bdd6c1;
  }
  .cards .card { display: grid; align-content: start; }
  .big, .mini b, .care-kpis b, .table .n { font-variant-numeric: tabular-nums; }
  .care-kpis span { display: grid; align-content: center; gap: .12rem; padding: .7rem 1rem; }
  .care-kpis b { display: block; color: #15553e; line-height: 1.15; font-size: 1.8rem; }
  .card .track { background: #cfded2; }
  .card .track i { background: #147453; }
  #lookup {
    padding: .85rem 1rem;
    margin-bottom: 1.25rem;
    background: #edf3ed;
    border-color: #cddecf;
  }
  .entry { padding-block: .95rem; }
  .entry .link,
  .origin { font-weight: 650; }
  .crm-preview { border-top: 1px solid var(--line); padding-top: 1rem; }
  .crm-preview h2 { margin-bottom: .8rem; }
  .table th { background: #edf3ed; }
  .table tbody tr:nth-child(even) { background: #fafcf9; }
  .table td .link { text-decoration-thickness: 1px; }
  .form-grid :is(input, select, textarea),
  #lookup input,
  .tools > input { border-color: #a1b7a9; }
  :is(input, select, textarea, button, a):focus-visible { outline-color: #a57118; }
  .headin :is(a, button):focus-visible { outline-color: #f4d697; }
  :is(.tabs, .report-nav) button:hover { background: #f7faf6; color: var(--teal); }
  #admin .bar { margin-bottom: .8rem; }
}

@media screen and (min-width: 1040px) {
  #admin {
    display: grid;
    grid-template-columns: 13.5rem minmax(0, 1fr);
    gap: 0 1.25rem;
    align-items: start;
  }
  #admin .bar, #admin > .hint { grid-column: 1 / -1; }
  #admin .tabs {
    display: grid;
    width: 100%;
    align-content: start;
    gap: .28rem;
    padding: .45rem;
    margin-top: .35rem;
  }
  #admin .tabs button { width: 100%; text-align: left; }
  #admin > .box { margin-top: .35rem; }
  #admin .tools .actions { margin-left: auto; }
  #admin .admin-table th:last-child { width: 7rem; }
}

@media screen and (max-width: 920px) {
  .headin { min-height: auto; }
  .headin #workNav { padding-block: .4rem 0; }
  .brand-block { margin-right: auto; }
  .headin nav a { min-height: 44px; }
}

@media screen and (max-width: 680px) {
  .headin { gap: .48rem .7rem; }
  .brand-block { padding-left: .65rem; }
  .brand-block .brandname { font-size: .875rem; }
  .headin #workNav a { font-size: .84rem; padding: .35rem .25rem; }
  .portal-link { font-size: .82rem; }
  .bar { margin-bottom: .85rem; }
  .tabs { width: 100%; gap: .1rem; padding: .2rem; }
  .tabs button, .report-nav button { padding: .45rem .6rem; font-size: .87rem; }
  .cards { gap: .5rem; }
  .care-kpis span { padding: .65rem .55rem; }
  .care-kpis b { font-size: 1.45rem; }
  #lookup { padding: .7rem; margin-bottom: .8rem; }
  .crm-preview { margin-top: .85rem; }
}

@media screen {
  .headin .session-menu { position:relative; flex:none; margin:0 0 0 auto; }
  .headin #accountsLink:not([hidden]) { margin-left:auto; }
  .headin #accountsLink:not([hidden]) + .session-menu { margin-left:0; }
  .session-menu summary { color:#fff; padding:.65rem .7rem; font-size:.95rem; border:1px solid #71968c; border-radius:.45rem; }
  .session-panel { position:absolute; z-index:12; inset-inline-end:0; inset-block-start:calc(100% + .4rem); width:min(17rem,85vw); padding:1rem; background:#fff; color:#163c33; border:1px solid #aec8bd; border-radius:.6rem; box-shadow:0 .55rem 1.5rem #14362929; }
  .session-panel strong,.session-panel span,.session-panel a { display:block; overflow-wrap:anywhere; }
  .session-panel span { font-size:.9rem; margin:.2rem 0 .55rem; }
  .session-panel a { color:#075747; padding:.55rem 0; }
  .session-panel a[hidden] { display:none; }
  .session-panel form button { width:100%; margin-top:.45rem; }
  @media(max-width:640px) {
    .headin:has(#accountsLink:not([hidden])) .brand-block { display:none; }
  }
}

/* Point-opening proposals, shared by operations and reviewers. */
.proposal-tools { align-items: end; gap: .85rem; }
.proposal-tools label { display: grid; gap: .35rem; font-weight: 600; color: var(--ink); }
.proposal-tools label:first-child { flex: 1 1 16rem; }
.proposal-tools input, .proposal-tools select { width: 100%; }
.proposal-tools > button { margin-left: auto; }
.proposal-filters { display: flex; flex-wrap: wrap; gap: .45rem; margin: .9rem 0 1.1rem; }
.proposal-filters button {
  display: inline-flex; align-items: center; gap: .45rem; padding: .45rem .7rem;
  min-height: 44px; color: #354d44; background: white; border: 1px solid #cad9ce;
}
.proposal-filters button[aria-pressed=true] { border-color: #267457; background: #e8f4eb; color: #114c37; }
.proposal-filters button span { font-weight: 700; padding: .05rem .35rem; border-radius: 4px; background: #ecf1ed; }
.proposal-filters button[aria-pressed=true] span { background: #cce7d4; }
.proposal-list { list-style: none; margin: 0; padding: 0; }
.proposal-list li {
  display: grid; grid-template-columns: 6.2rem minmax(0,1fr) auto;
  align-items: center; gap: 1rem; padding: 1rem 0; border-top: 1px solid var(--line);
}
.proposal-info h3 { margin: .35rem 0 .1rem; font-size: 1.14rem; line-height: 1.25; }
.proposal-info p { margin: 0 0 .18rem; overflow-wrap: anywhere; }
.proposal-info .proposal-byline, .proposal-audit span { color: #4e665a; font-size: .9rem; }
.proposal-thumb {
  width: 100%; aspect-ratio: 4/3; border: 1px solid #d2dfd4; border-radius: .45rem;
  display: grid; place-items: center; background: #f0f4ee; color: #4e665a; font-size: .82rem; text-align: center;
}
.proposal-thumb img { width: 100%; height: 100%; object-fit: cover; border-radius: inherit; }
.proposal-status {
  display: inline-flex; align-items: center; width: max-content; max-width: 100%;
  padding: .18rem .55rem; border-radius: .35rem; font-size: .85rem; font-weight: 650;
}
.proposal-status.pending { background: #fff0c9; color: #69420a; }
.proposal-status.approved { background: #dff1e1; color: #13562f; }
.proposal-status.rejected { background: #fbe6e2; color: #843728; }
.proposal-empty, .proposal-no-photo { background: #f4f7f3; color: #465f53; padding: 1rem; border-radius: .45rem; }
.proposal-detail { padding: 0 1.3rem 1rem; }
.proposal-detail .form-head { align-items: flex-start; gap: .7rem; padding-top: 1rem; }
.proposal-detail .form-head > div { flex: 1; }
.proposal-detail .form-head h2 { margin: .35rem 0 0; }
.proposal-content dl { display: grid; grid-template-columns: minmax(7rem,auto) 1fr; gap: .4rem 1rem; margin: 1rem 0; }
.proposal-content dt { color: #52665d; }
.proposal-content dd { min-width: 0; margin: 0; font-weight: 550; overflow-wrap: anywhere; }
.proposal-block { border-top: 1px solid var(--line); margin-top: .95rem; padding-top: .75rem; }
.proposal-block h3, .proposal-picker h3 { margin: .1rem 0 .55rem; font-size: 1.06rem; }
.proposal-block p, .proposal-detail p { white-space: pre-line; overflow-wrap: anywhere; }
.proposal-gallery, #photoDrafts { display: grid; grid-template-columns: repeat(auto-fill,minmax(7rem,1fr)); gap: .65rem; }
.proposal-gallery figure { margin: 0; min-width: 0; }
.proposal-gallery a { display: block; }
.proposal-gallery img, #photoDrafts img { display: block; width: 100%; aspect-ratio: 4/3; object-fit: cover; border: 1px solid var(--line); border-radius: .4rem; }
.proposal-gallery figcaption { color: #4e665a; font-size: .8rem; overflow-wrap: anywhere; }
.proposal-actions { display: flex; flex-wrap: wrap; gap: .5rem; margin: .7rem 0; }
.proposal-actions [data-action=review-reject] { color: #7d332c; border-color: #cdaea8; }
.proposal-note { display: grid; gap: .35rem; }
.proposal-note textarea { width: 100%; min-height: 5rem; padding: .55rem; border: 1px solid #a6b9ab; }
.proposal-audit { list-style: none; margin: 0; padding: 0; }
.proposal-audit li { display: grid; gap: .1rem; padding: .3rem 0; overflow-wrap: anywhere; }
.proposal-picker { border: 1px solid var(--line); padding: .8rem; border-radius: .55rem; }
.proposal-picker input { display: block; padding: .5rem 0; }
.proposal-picker .hint, #photoPickStatus { font-size: .88rem; }
#photoPickStatus:empty { display: none; }
#photoDrafts { grid-template-columns: repeat(auto-fill,minmax(6rem,1fr)); }
#photoDrafts button { margin-top: .2rem; min-height: 42px; }
@media screen and (max-width: 650px) {
 .proposal-list li { grid-template-columns: 4.6rem minmax(0,1fr); gap: .5rem .7rem; }
 .proposal-list li > button { grid-column: 2; justify-self: start; }
 .proposal-tools label { width: 100%; }
 .proposal-detail { padding: 0 .8rem .8rem; }
 .proposal-content dl { grid-template-columns: minmax(0,1fr); gap: .12rem; }
 .proposal-content dd:not(:last-child) { margin-bottom: .45rem; }
}

.cm-panel { min-width: 0; }
.cm-panel h2 { margin: 0; }
.cm-template {
  display: inline-flex; align-items: center; justify-content: center; min-height: 44px;
  padding: .45rem .8rem; border: 1px solid #a9beb4; border-radius: 8px;
  background: #fff; color: var(--teal); font-weight: 600; text-decoration: underline; text-underline-offset: .16em;
}
.cm-suggestions { margin-top: 1.25rem; border-top: 1px solid var(--line); padding-top: 1rem; }
.cm-suggestions h3 { margin: 0; }
.cm-controls { display: flex; align-items: end; gap: .7rem; flex-wrap: wrap; margin: 1rem 0; }
.cm-controls label { display: grid; gap: .22rem; min-width: 0; font-size: .92rem; color: var(--ink); font-weight: 600; }
.cm-controls input, .cm-controls select { width: 100%; max-width: 18rem; }
.cm-controls input, .cm-controls select, .cm-controls button { min-height: 44px; }
.cm-results { margin-top: .95rem; }
.cm-count, .cm-preview > p { margin: .5rem 0 .85rem; color: var(--muted); }
.cm-count, .cm-table .table th, .cm-table .table td { font-size: .92rem; }
.cm-table .table td { white-space: normal; overflow-wrap: anywhere; vertical-align: middle; }
.cm-table .table td small { display: block; color: var(--muted); font-size: .85rem; }
.cm-table .table button { padding: .45rem .55rem; line-height: 1.35; min-height: 44px; }
.cm-caption { position: absolute; height: 1px; width: 1px; padding: 0; overflow: hidden; clip-path: inset(50%); }
.cm-status { white-space: nowrap; }
.cm-late { font-weight: 700; color: #903d28; }
.cm-message, .cm-issues { padding: .65rem .8rem; background: #fff1e9; color: #813d28; border-inline-start: 3px solid #ae6546; }
.cm-issues ul { margin: .5rem 0 0; padding-inline-start: 1.2rem; max-height: 14rem; overflow: auto; }
.cm-preview { min-width: 0; }
.cm-preview .table { min-width: 29rem; }
.cm-panel .cm-table .table { min-width: 28rem; }
.cm-panel .cm-table:has(th:nth-child(6)) .table { min-width: 36rem; }
.cm-panel .cm-table:has(th:nth-child(8)) .table { min-width: 48rem; }
.cm-panel .cm-results:has(th:nth-child(8)) td:nth-child(3) { white-space: nowrap; text-align: right; font-variant-numeric: tabular-nums; }
.cm-panel .cm-results:has(th:nth-child(8)) th:nth-child(3) { text-align: right; }
.cm-panel .cm-controls + .cm-results .cm-table { max-height: min(60vh,35rem); }
@media(max-width:600px) {
  .cm-controls label { flex: 1 1 12rem; }
  .cm-controls label :is(select,input) { max-width: none; }
  .cm-panel .tools > .actions { width: 100%; justify-content: start; }
}
`;var Gt="Ch\u1EDD xem x\xE9t",Uo=6,Bo=u.object({version:u.number().int().positive(),status:u.enum(["\u0110\xE3 duy\u1EC7t","T\u1EEB ch\u1ED1i"]),note:u.string().trim().max(3e3).default("")});function Ra(t,e,n){if(t.role==="root")return t.authSource==="standalone"||!n?{sql:"EXISTS (SELECT 1 FROM crm_records WHERE kind='role_named' AND id=? AND COALESCE(json_extract(data,'$.active'),1)=1)",args:[t.username||"adminroot"]}:{sql:"EXISTS (SELECT 1 FROM crm_records WHERE kind='role_owner' AND id=? AND json_extract(data,'$.userId')=?)",args:[n,e]};let a=t.username?"kind='role_named' AND id=?":"kind='role_grant'",r=t.username?[t.username,e]:[e];r.push(t.role||"");let o=[a,"json_extract(data,'$.userId')=?","json_extract(data,'$.active')=1","json_extract(data,'$.role')=?"];return t.role==="sale"&&(o.push("json_extract(data,'$.rep')=?"),r.push(t.rep)),{sql:"EXISTS (SELECT 1 FROM crm_records WHERE "+o.join(" AND ")+")",args:r}}function lt(t){return{at:new Date().toISOString(),by:t.username||t.email,role:t.role}}function Na(t,e){let{version:n,status:a,note:r}=Bo.parse(t);if(a==="T\u1EEB ch\u1ED1i"&&!r)throw new F(400,"Vui l\xF2ng nh\u1EADp l\xFD do t\u1EEB ch\u1ED1i m\u1EDF \u0111i\u1EC3m.");return{version:n,status:a,review:{...lt(e),status:a,note:r}}}function fn(t,e){return"proposal-photos/"+t+"/"+e+".jpg"}async function bn(t,e){if(!(t instanceof File)||t.size<4||t.size>2e6)throw new F(400,e);let n=new Uint8Array(await t.arrayBuffer());if(n[0]!==255||n[1]!==216||n[2]!==255)throw new F(400,"\u1EA2nh JPEG kh\xF4ng h\u1EE3p l\u1EC7.");return n}async function yn(t,e,n,a,r,o){let s=n.photos||[];if(!Array.isArray(s))throw new F(409,"Danh s\xE1ch \u1EA3nh c\u1EE7a \u0111\u1EC1 xu\u1EA5t ch\u01B0a h\u1EE3p l\u1EC7.");if(a.length&&s.length+a.length>Uo)throw new F(400,"M\u1ED7i \u0111\u1EC1 xu\u1EA5t c\xF3 th\u1EC3 l\u01B0u t\u1ED1i \u0111a 6 \u1EA3nh.");let i=[...s];for(let c of a){let d=await bn(c,"M\u1ED7i \u1EA3nh m\u1EDF \u0111i\u1EC3m ph\u1EA3i l\xE0 \u1EA3nh JPEG, dung l\u01B0\u1EE3ng t\u1ED1i \u0111a 2 MB."),l=crypto.randomUUID(),h=fn(e,l);await t.put(h,d,{httpMetadata:{contentType:"image/jpeg"}}),o.push(h),i.push({id:l,...lt(r)})}return i}async function vn(t,e){if(e.length)try{await t.delete(e)}catch{console.error("Kh\xF4ng th\u1EC3 thu h\u1ED3i \u1EA3nh ch\u01B0a g\u1EAFn v\u1EDBi h\u1ED3 s\u01A1.")}}var wn=`<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light">
<title>\u0110\u0103ng nh\u1EADp | IDS CRM</title>
<style>
:root{font:100%/1.55 Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:#17332f;background:#f2f6f4;--green:#09634f;--line:#cdded6;--muted:#48645a}
*{box-sizing:border-box}[hidden]{display:none!important}body{margin:0}a{color:var(--green)}button,a,input{font:inherit}a:focus-visible,button:focus-visible,input:focus-visible{outline:3px solid #d59631;outline-offset:3px}
header{background:#103b35;border-bottom:3px solid #7eba9c;color:white}.head{max-width:74rem;margin:auto;min-height:4.5rem;display:flex;align-items:center;flex-wrap:wrap;gap:.6rem 1rem;padding:.7rem 2.1rem}.brand{font-size:2.05rem;font-weight:850;font-style:italic;letter-spacing:-.06em;color:white;text-decoration:none}.appname{font-size:1rem;border-left:1px solid #75a095;padding-left:1rem}.session-tools{margin-left:auto;display:flex;align-items:center;flex-wrap:wrap;gap:.8rem}.session-tools span{font-size:.9rem;overflow-wrap:anywhere}.session-tools form{margin:0}.signout{background:transparent;border:1px solid #8db3a5;color:white;cursor:pointer;border-radius:.5rem;padding:.45rem .8rem;min-height:2.65rem}
main{max-width:74rem;margin:auto;padding:clamp(2rem,5vw,3.8rem) 2.1rem 3rem}.intro{max-width:54rem}h1{font:500 clamp(2.2rem,4.8vw,3.9rem)/1.08 Georgia,"Times New Roman",serif;letter-spacing:-.035em;margin:0 0 .85rem}.intro p{margin:0;color:var(--muted);font-size:1.08rem}
.account{border:1px solid #bed7ca;border-left:4px solid var(--green);background:#e7f2ec;border-radius:.5rem;padding:.8rem 1rem;margin:1.3rem 0 0;overflow-wrap:anywhere}.account p{margin:0}.account a{font-weight:650}
.auth-layout{display:grid;grid-template-columns:minmax(19rem,26rem) minmax(0,1fr);gap:1.5rem;margin-top:1.75rem;align-items:start}
.auth-box{background:white;border:1px solid var(--line);border-top:3px solid var(--green);border-radius:.75rem;padding:1.3rem 1.4rem}
.auth-tabs{display:flex;gap:.4rem;margin-bottom:1rem;border-bottom:1px solid var(--line);padding-bottom:.65rem}
.auth-tabs button{flex:1;border:1px solid transparent;background:#eff5f1;color:#35554a;border-radius:.45rem;min-height:2.5rem;font-weight:650;cursor:pointer;padding:.35rem .6rem;font-size:.93rem}
.auth-tabs button[aria-selected="true"]{background:var(--green);color:white}
.auth-box h2{font-size:1.3rem;margin:0 0 .25rem}.auth-box p{color:var(--muted);margin:.25rem 0 .75rem;font-size:.94rem}
.auth-box label{display:block;font-weight:650;margin:.75rem 0 .25rem;font-size:.94rem}
.auth-box input{display:block;width:100%;background:white;color:#17332f;border:1px solid #8aa79a;border-radius:.45rem;min-height:2.75rem;padding:.5rem .7rem}
.pwd-wrap{display:flex;gap:.4rem}.pwd-wrap input{flex:1}.pwd-wrap button{flex:none;background:white;color:var(--green);border:1px solid #8aa79a;border-radius:.45rem;padding:0 .75rem;cursor:pointer;font-weight:600;min-height:2.75rem}
.submit-btn{font:inherit;cursor:pointer;border:0;border-radius:.5rem;background:var(--green);color:white;min-height:2.85rem;width:100%;font-weight:650;padding:.55rem 1rem;margin:.95rem 0 .2rem}
.submit-btn:hover{background:#084d3f}.submit-btn:disabled{opacity:.65;cursor:default}
.status-msg{margin:.6rem 0 0;padding:.55rem .8rem;border-radius:.35rem;background:#e7f2ec;color:#164b3a;font-size:.92rem}
.status-msg.error{background:#faf0e9;color:#743c25;border-left:3px solid #aa583b}
.gateway-alt{margin-top:.9rem;padding-top:.8rem;border-top:1px solid var(--line);font-size:.9rem;color:var(--muted)}
.gateway-alt a{font-weight:650}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,15.5rem),1fr));gap:.9rem}
.card{border:1px solid var(--line);border-top:3px solid #82a897;background:white;border-radius:.75rem;padding:1.15rem 1.25rem;display:flex;flex-direction:column;min-width:0}
.card.active{border-top-color:var(--green);box-shadow:0 3px 12px #163f2a12}
.card h2{font-size:1.3rem;margin:0 0 .35rem;letter-spacing:-.02em}.card p{color:var(--muted);margin:.1rem 0 1.15rem;font-size:.94rem}
.alias-tag{font-size:.86rem;color:#43685b;display:block;margin:-.1rem 0 .5rem;font-weight:600}
.action{border-radius:.5rem;font-weight:650;font-size:.95rem;padding:.55rem .8rem;margin-top:auto;display:flex;align-items:center;justify-content:center;min-height:2.7rem;text-align:center;color:white;background:var(--green);text-decoration:none;border:0;cursor:pointer;width:100%}
.action:hover{background:#084d3f}
.action.secondary{background:#eaf3ee;color:var(--green);border:1px solid #9fc0b1}
.action.secondary:hover{background:#dcece3}
.help{margin:1.35rem 0 0;color:var(--muted);font-size:.93rem}.notice{font-size:.98rem;color:#72420b;margin:.85rem 0 0}.retry{font:inherit;background:white;color:var(--green);border:1px solid var(--line);padding:.35rem .8rem;border-radius:.4rem;margin-left:.3rem;cursor:pointer}.skip{position:absolute;top:-100vh}.skip:focus{top:.5rem;left:.5rem;background:white;padding:.6rem;z-index:2}
@media(max-width:860px){.auth-layout{grid-template-columns:1fr}main{padding:1.8rem 1.15rem}.head{padding:.7rem 1.15rem}}
</style>
</head>
<body>
<a class="skip" href="#main">\u0110\u1EBFn ph\u1EA7n \u0111\u0103ng nh\u1EADp</a>
<header><div class="head">
  <a class="brand" href="/">IDS</a>
  <span class="appname">CRM \xB7 Qu\u1EA3n l\xFD b\xE1n h\xE0ng</span>
  <div class="session-tools" id="session-tools" hidden>
    <span id="identity"></span>
    <form id="logout-form" action="/api/auth/logout" method="post" target="_top"><button class="signout" type="submit">\u0110\u0103ng xu\u1EA5t</button></form>
  </div>
</div></header>
<main id="main">
  <div class="intro">
    <h1 id="page-title">\u0110\u0103ng nh\u1EADp IDS CRM</h1>
    <p id="intro-text">\u0110\u0103ng nh\u1EADp tr\u1EF1c ti\u1EBFp b\u1EB1ng t\xE0i kho\u1EA3n IDS ho\u1EB7c k\xEDch ho\u1EA1t t\xE0i kho\u1EA3n nh\xE2n s\u1EF1 b\u1EB1ng m\xE3 m\u1ED9t l\u1EA7n do Admin Root c\u1EA5p.</p>
  </div>

  <section class="account" id="account" hidden aria-live="polite"><p id="account-text"></p></section>

  <section id="bootstrap-box" class="auth-box" style="max-width:36rem;margin-top:1.35rem" hidden aria-labelledby="bootstrap-title">
    <h2 id="bootstrap-title">Kh\u1EDFi t\u1EA1o Admin Root l\u1EA7n \u0111\u1EA7u</h2>
    <p>H\u1EC7 th\u1ED1ng \u0111\u1ED9c l\u1EADp ch\u01B0a c\xF3 m\u1EADt kh\u1EA9u ch\u1EE7 s\u1EDF h\u1EEFu. Thi\u1EBFt l\u1EADp m\u1EADt kh\u1EA9u cho t\xE0i kho\u1EA3n <b>adminroot</b> \u0111\u1EC3 b\u1EAFt \u0111\u1EA7u qu\u1EA3n l\xFD nh\xE2n s\u1EF1 v\xE0 d\u1EEF li\u1EC7u CRM.</p>
    <form id="bootstrap-form" autocomplete="off">
      <label for="boot-name">H\u1ECD v\xE0 t\xEAn qu\u1EA3n tr\u1ECB vi\xEAn</label>
      <input id="boot-name" type="text" maxlength="120" placeholder="V\xED d\u1EE5: Nguy\u1EC5n Cao \u0110\u1EA1t" required>
      <label for="boot-pwd">M\u1EADt kh\u1EA9u Admin Root (t\u1ED1i thi\u1EC3u 8 k\xFD t\u1EF1)</label>
      <input id="boot-pwd" type="password" minlength="8" maxlength="128" required autocomplete="new-password">
      <button class="submit-btn" id="boot-submit" type="submit">Kh\u1EDFi t\u1EA1o v\xE0 v\xE0o qu\u1EA3n l\xFD t\xE0i kho\u1EA3n</button>
      <p id="boot-status" class="status-msg" role="status" hidden></p>
    </form>
  </section>

  <section id="chatgpt-activation" class="auth-box" style="max-width:36rem;margin-top:1.35rem" hidden aria-labelledby="cgpt-activate-title">
    <h2 id="cgpt-activate-title">Li\xEAn k\u1EBFt t\xE0i kho\u1EA3n IDS v\u1EDBi email hi\u1EC7n t\u1EA1i</h2>
    <p>Nh\u1EADp t\xEAn \u0111\u0103ng nh\u1EADp IDS v\xE0 m\xE3 k\xEDch ho\u1EA1t 24 gi\u1EDD do Admin Root c\u1EA5p \u0111\u1EC3 g\u1EAFn v\u1EDBi phi\xEAn \u0111\u0103ng nh\u1EADp hi\u1EC7n t\u1EA1i.</p>
    <form id="cgpt-activate-form" autocomplete="off">
      <label for="cgpt-username">T\xEAn \u0111\u0103ng nh\u1EADp IDS</label>
      <input id="cgpt-username" type="text" required maxlength="40" placeholder="V\xED d\u1EE5: salerep01" autocapitalize="none" spellcheck="false">
      <label for="cgpt-code">M\xE3 k\xEDch ho\u1EA1t m\u1ED9t l\u1EA7n</label>
      <input id="cgpt-code" type="password" required maxlength="96" autocomplete="one-time-code" autocapitalize="none" spellcheck="false">
      <button id="cgpt-submit" class="submit-btn" type="submit">K\xEDch ho\u1EA1t v\xE0 m\u1EDF trang l\xE0m vi\u1EC7c</button>
      <p id="cgpt-status" class="status-msg" role="status" hidden></p>
    </form>
  </section>

  <div class="auth-layout" id="auth-layout">
    <section class="auth-box" id="standalone-panel" aria-label="\u0110\u0103ng nh\u1EADp t\xE0i kho\u1EA3n IDS">
      <div class="auth-tabs" role="tablist">
        <button type="button" role="tab" id="tab-login" aria-selected="true">\u0110\u0103ng nh\u1EADp</button>
        <button type="button" role="tab" id="tab-activate" aria-selected="false">K\xEDch ho\u1EA1t m\xE3 24h</button>
      </div>

      <form id="login-form" autocomplete="on">
        <h2>T\xE0i kho\u1EA3n IDS</h2>
        <p id="login-target-hint">Nh\u1EADp t\xEAn \u0111\u0103ng nh\u1EADp v\xE0 m\u1EADt kh\u1EA9u \u0111\u1EC3 m\u1EDF kh\xF4ng gian l\xE0m vi\u1EC7c.</p>
        <label for="login-username">T\xEAn \u0111\u0103ng nh\u1EADp IDS</label>
        <input id="login-username" name="username" type="text" required maxlength="40" placeholder="V\xED d\u1EE5: adminroot, salerep01" autocomplete="username" autocapitalize="none" spellcheck="false">
        <label for="login-password">M\u1EADt kh\u1EA9u</label>
        <div class="pwd-wrap">
          <input id="login-password" name="password" type="password" required maxlength="128" autocomplete="current-password">
          <button type="button" id="toggle-login-pwd" aria-controls="login-password" aria-pressed="false">Hi\u1EC7n</button>
        </div>
        <button id="login-submit" class="submit-btn" type="submit">\u0110\u0103ng nh\u1EADp v\xE0o CRM</button>
        <p id="login-status" class="status-msg" role="status" hidden></p>
      </form>

      <form id="pw-activate-form" autocomplete="off" hidden>
        <h2>K\xEDch ho\u1EA1t & \u0111\u1EB7t m\u1EADt kh\u1EA9u</h2>
        <p>D\xF9ng m\xE3 k\xEDch ho\u1EA1t 24 gi\u1EDD do Admin Root c\u1EA5p \u0111\u1EC3 k\xEDch ho\u1EA1t t\xE0i kho\u1EA3n v\xE0 t\u1EA1o m\u1EADt kh\u1EA9u \u0111\u0103ng nh\u1EADp ri\xEAng.</p>
        <label for="act-username">T\xEAn \u0111\u0103ng nh\u1EADp IDS</label>
        <input id="act-username" type="text" required maxlength="40" placeholder="V\xED d\u1EE5: salerep01" autocapitalize="none" spellcheck="false">
        <label for="act-fullname">H\u1ECD v\xE0 t\xEAn (t\xF9y ch\u1ECDn)</label>
        <input id="act-fullname" type="text" maxlength="120" placeholder="V\xED d\u1EE5: Tr\u1EA7n Minh Tu\u1EA5n">
        <label for="act-code">M\xE3 k\xEDch ho\u1EA1t m\u1ED9t l\u1EA7n</label>
        <input id="act-code" type="text" required maxlength="96" placeholder="XXXX-XXXX-XXXX-..." autocapitalize="characters" spellcheck="false">
        <label for="act-password">M\u1EADt kh\u1EA9u m\u1EDBi (\xEDt nh\u1EA5t 8 k\xFD t\u1EF1)</label>
        <input id="act-password" type="password" required minlength="8" maxlength="128" autocomplete="new-password">
        <button id="act-submit" class="submit-btn" type="submit">K\xEDch ho\u1EA1t v\xE0 \u0111\u0103ng nh\u1EADp</button>
        <p id="act-status" class="status-msg" role="status" hidden></p>
      </form>

      <div class="gateway-alt" id="gateway-alt" hidden>
        Ho\u1EB7c <a id="gateway-link" target="_top" href="/signin-with-chatgpt?return_to=%2Flogin">\u0111\u0103ng nh\u1EADp qua c\u1ED5ng ChatGPT Sites</a> n\u1EBFu tri\u1EC3n khai tr\xEAn mi\u1EC1n n\u1ED9i b\u1ED9 ChatGPT.
      </div>
    </section>

    <div class="grid" id="role-grid" aria-label="Kh\xF4ng gian l\xE0m vi\u1EC7c theo vai tr\xF2">
      <article class="card" data-role="sale" data-sample="salerep01"><h2>Sale</h2><span class="alias-tag">T\xE0i kho\u1EA3n m\u1EABu \xB7 salerep01</span><p>Ch\u0103m s\xF3c kh\xE1ch ph\u1EE5 tr\xE1ch, ghi nh\u1EADn l\u01B0\u1EE3t gh\xE9 v\xE0 g\u1EEDi \u0111\u1EC1 xu\u1EA5t m\u1EDF \u0111i\u1EC3m.</p><a class="action secondary" href="/sale" data-pick-role="sale">Ch\u1ECDn vai tr\xF2 Sale</a></article>
      <article class="card" data-role="supervisor" data-sample="giamsat01"><h2>Gi\xE1m s\xE1t</h2><span class="alias-tag">T\xE0i kho\u1EA3n \xB7 giamsat01</span><p>Theo d\xF5i ho\u1EA1t \u0111\u1ED9ng c\u1EE7a \u0111\u1ED9i Sale, xem h\xECnh \u1EA3nh v\xE0 duy\u1EC7t \u0111\u1EC1 xu\u1EA5t m\u1EDF \u0111i\u1EC3m.</p><a class="action secondary" href="/supervisor" data-pick-role="supervisor">Ch\u1ECDn vai tr\xF2 Gi\xE1m s\xE1t</a></article>
      <article class="card" data-role="director" data-sample="giamdoc01"><h2>Gi\xE1m \u0111\u1ED1c</h2><span class="alias-tag">T\xE0i kho\u1EA3n \xB7 giamdoc01</span><p>Xem k\u1EBFt qu\u1EA3 PCO, tu\u1ED5i n\u1EE3 to\xE0n \u0111\u1ED9i, b\xE1o c\xE1o t\u1EEBng kh\xE1ch h\xE0ng v\xE0 duy\u1EC7t m\u1EDF \u0111i\u1EC3m.</p><a class="action secondary" href="/director" data-pick-role="director">Ch\u1ECDn vai tr\xF2 Gi\xE1m \u0111\u1ED1c</a></article>
      <article class="card" data-role="saleadmin" data-sample="saleadmin01"><h2>Sale Admin</h2><span class="alias-tag">T\xE0i kho\u1EA3n \xB7 saleadmin01</span><p>Qu\u1EA3n l\xFD d\u1EEF li\u1EC7u kh\xE1ch h\xE0ng, nh\u1EADp Excel mua h\xE0ng & c\xF4ng n\u1EE3, t\u1ED5ng h\u1EE3p PCO.</p><a class="action secondary" href="/admin" data-pick-role="saleadmin">Ch\u1ECDn vai tr\xF2 Sale Admin</a></article>
      <article class="card" data-role="root" data-sample="adminroot"><h2>Admin Root</h2><span class="alias-tag">T\xE0i kho\u1EA3n \xB7 adminroot</span><p>Qu\u1EA3n l\xFD nh\xE2n s\u1EF1, \u0111\u1EB7t m\u1EADt kh\u1EA9u/c\u1EA5p m\xE3 k\xEDch ho\u1EA1t v\xE0 truy c\u1EADp m\u1ECDi khu v\u1EF1c.</p><a class="action secondary" href="/accounts" data-pick-role="root">Ch\u1ECDn vai tr\xF2 Admin Root</a></article>
    </div>
  </div>

  <p id="help" class="help">Ch\u1ECDn m\u1ED9t th\u1EBB vai tr\xF2 b\xEAn ph\u1EA3i \u0111\u1EC3 \u0111i\u1EC1n nhanh g\u1EE3i \xFD t\xE0i kho\u1EA3n, ho\u1EB7c \u0111\u0103ng nh\u1EADp b\u1EB1ng t\xEAn t\xE0i kho\u1EA3n IDS c\u1EE7a b\u1EA1n.</p>
  <p id="notice" class="notice" role="status" hidden></p>
  <noscript><p class="notice">B\u1EADt JavaScript \u0111\u1EC3 \u0111\u0103ng nh\u1EADp v\xE0 m\u1EDF c\xE1c ch\u1EE9c n\u0103ng IDS CRM.</p></noscript>
</main>
<script>
'use strict';
(() => {
 const nativeFetch = window.fetch.bind(window);
 const p = new URLSearchParams(location.search);
 if (p.has('api')) {
  const v = (p.get('api') || '').trim().replace(/\\/$/, '');
  try { if (!v || v === 'reset') localStorage.removeItem('ids-crm-api-origin'); else if (/^https?:\\/\\//i.test(v)) localStorage.setItem('ids-crm-api-origin', v); } catch {}
 }
 let apiOrigin = '';
 try { apiOrigin = localStorage.getItem('ids-crm-api-origin') || ''; } catch {}
 window.idsApiUrl = path => (apiOrigin && path.startsWith('/')) ? apiOrigin + path : path;
 if (apiOrigin && apiOrigin !== location.origin) {
  window.fetch = (input, init = {}) => {
   const raw = typeof input === 'string' ? input : input.url;
   const u = new URL(raw, location.href);
   if (u.origin === location.origin && (u.pathname.startsWith('/api/') || u.pathname.startsWith('/templates/'))) {
    const headers = new Headers(init.headers || (input instanceof Request ? input.headers : undefined));
    try { const t = sessionStorage.getItem('ids-crm-auth-token'); if (t && !headers.has('Authorization')) headers.set('Authorization', 'Bearer ' + t); } catch {}
    return nativeFetch(apiOrigin + u.pathname + u.search, { ...init, headers, mode: 'cors' });
   }
   return nativeFetch(input, init);
  };
 }
})();
const roles={sale:'Sale',supervisor:'Gi\xE1m s\xE1t',director:'Gi\xE1m \u0111\u1ED1c',saleadmin:'Sale Admin',root:'Admin Root'};
const paths={sale:'/sale',supervisor:'/supervisor',director:'/director',saleadmin:'/admin',root:'/accounts'};
const samples={sale:'salerep01',supervisor:'giamsat01',director:'giamdoc01',saleadmin:'saleadmin01',root:'adminroot'};
const byId=id=>document.getElementById(id);
const cleanEmail=e=>(e&&!/@(example\\.invalid|ids\\.local)$/i.test(e))?e:'';
const params=new URLSearchParams(location.search);
let preferredReturn=params.get('return_to')||'';
if(!Object.values(paths).includes(preferredReturn))preferredReturn='';
let isAuthenticated=false;

function setTab(mode){
 const login=mode==='login';
 byId('tab-login').setAttribute('aria-selected',String(login));
 byId('tab-activate').setAttribute('aria-selected',String(!login));
 byId('login-form').hidden=!login;
 byId('pw-activate-form').hidden=login;
}
byId('tab-login').onclick=()=>setTab('login');
byId('tab-activate').onclick=()=>setTab('activate');

byId('toggle-login-pwd').onclick=()=>{
 const input=byId('login-password');
 const show=input.type==='password';
 input.type=show?'text':'password';
 byId('toggle-login-pwd').textContent=show?'\u1EA8n':'Hi\u1EC7n';
 byId('toggle-login-pwd').setAttribute('aria-pressed',String(show));
};

function selectRoleCard(roleKey){
 if(isAuthenticated)return;
 preferredReturn=paths[roleKey]||'';
 for(const c of document.querySelectorAll('[data-role]'))c.classList.toggle('active',c.dataset.role===roleKey);
 setTab('login');
 if(!byId('login-username').value||Object.values(samples).includes(byId('login-username').value)){
  byId('login-username').value=samples[roleKey]||'';
 }
 byId('login-target-hint').textContent='\u0110\u0103ng nh\u1EADp \u0111\u1EC3 m\u1EDF kh\xF4ng gian '+roles[roleKey]+'.';
 (byId('login-username').value?byId('login-password'):byId('login-username')).focus();
}

document.addEventListener('click',e=>{
 const pick=e.target.closest('[data-pick-role]');
 if(!pick||isAuthenticated)return;
 e.preventDefault();
 selectRoleCard(pick.dataset.pickRole);
});

function saveTokenAndGo(token,role){
 if(token){try{sessionStorage.setItem('ids-crm-auth-token',token)}catch{}}
 const target=(preferredReturn && (role==='root' || preferredReturn===paths[role] || (['director','supervisor'].includes(role)&&['/director','/supervisor'].includes(preferredReturn))))
  ? preferredReturn
  : (paths[role]||'/login');
 location.replace(target);
}

async function showAccount(){
 const error=byId('notice');error.hidden=true;
 try{
  const res=await fetch('/api/session',{cache:'no-store'});
  if(!res.ok)throw new Error();
  const session=await res.json();
  if(session.chatgptGatewayMode){
   byId('gateway-alt').hidden=false;
   if(preferredReturn)byId('gateway-link').href='/signin-with-chatgpt?return_to='+encodeURIComponent(preferredReturn);
  }
  if(!session.authenticated){
   byId('bootstrap-box').hidden=!session.needsBootstrap;
   if(preferredReturn){
    const rk=Object.keys(paths).find(k=>paths[k]===preferredReturn);
    if(rk)selectRoleCard(rk);
   }
   return;
  }
  isAuthenticated=true;
  byId('session-tools').hidden=false;
  byId('identity').textContent=[session.fullName,session.username,cleanEmail(session.email)].filter(Boolean).join(' \xB7 ');
  const logoutForm=byId('logout-form');
  if(session.authSource==='chatgpt')logoutForm.action='/signout-with-chatgpt?return_to=%2Flogin';
  else{
   logoutForm.action='/api/auth/logout';
   logoutForm.onsubmit=()=>{try{sessionStorage.removeItem('ids-crm-auth-token')}catch{}};
  }
  byId('account').hidden=false;
  byId('standalone-panel').hidden=true;
  byId('bootstrap-box').hidden=true;
  byId('auth-layout').style.gridTemplateColumns='1fr';

  const role=session.role;
  const roleText=roles[role];
  const alias=session.username||'';
  const roleForPath=Object.keys(paths).find(key=>location.pathname.replace(/\\/$/,'')===paths[key]);
  const allowed=key=>key===role||role==='root';
  const canUsePage=allowed(roleForPath)||(['director','supervisor'].includes(role)&&['director','supervisor'].includes(roleForPath));

  byId('page-title').textContent=roleText?'Kh\xF4ng gian l\xE0m vi\u1EC7c':'Li\xEAn k\u1EBFt t\xE0i kho\u1EA3n IDS';
  byId('intro-text').textContent=roleText?'Ch\u1ECDn khu v\u1EF1c l\xE0m vi\u1EC7c \u0111\u01B0\u1EE3c c\u1EA5p cho t\xE0i kho\u1EA3n c\u1EE7a b\u1EA1n.':'Nh\u1EADp m\xE3 k\xEDch ho\u1EA1t do Admin Root cung c\u1EA5p \u0111\u1EC3 li\xEAn k\u1EBFt t\xE0i kho\u1EA3n.';
  byId('account-text').textContent=roleText?(alias?'T\xEAn \u0111\u0103ng nh\u1EADp: '+alias+' \xB7 ':'')+'Quy\u1EC1n hi\u1EC7n t\u1EA1i: '+roleText+(role==='sale'&&session.rep?' \xB7 M\xE3 Sale '+session.rep:'')+'.':'\u0110\xE3 x\xE1c th\u1EF1c t\xE0i kho\u1EA3n '+cleanEmail(session.email)+'.';

  const suspended=Boolean(alias&&!roleText);
  byId('chatgpt-activation').hidden=Boolean(roleText)||suspended||session.authSource!=='chatgpt';
  if(suspended){
   byId('page-title').textContent='T\xE0i kho\u1EA3n \u0111ang t\u1EA1m ng\u1EEBng';
   byId('intro-text').textContent='Li\xEAn h\u1EC7 Admin Root \u0111\u1EC3 ki\u1EC3m tra quy\u1EC1n truy c\u1EADp.';
   byId('account-text').textContent='T\xEAn \u0111\u0103ng nh\u1EADp: '+alias;
   byId('help').hidden=true;
  }
  if(roleForPath&&!canUsePage&&roleText){
    byId('account-text').append(document.createTextNode(' T\xE0i kho\u1EA3n n\xE0y ch\u01B0a c\xF3 quy\u1EC1n m\u1EDF '+roles[roleForPath]+'. '));
    const link=document.createElement('a');link.href=paths[role];link.textContent='M\u1EDF trang '+roleText;byId('account-text').append(link);
  }
  for(const card of document.querySelectorAll('[data-role]')){
   const key=card.dataset.role;const action=card.querySelector('a');
   const caption=card.querySelector('.alias-tag');
   action.removeAttribute('data-pick-role');
   action.classList.remove('secondary');
   if(roleText&&!allowed(key)){card.hidden=true;continue;}
   if(role==='root'&&key==='supervisor'){card.hidden=true;continue;}
   if(role==='root'&&key==='director')card.querySelector('h2').textContent='Gi\xE1m s\xE1t v\xE0 Gi\xE1m \u0111\u1ED1c';
   if(role===key&&alias)caption.textContent='T\xE0i kho\u1EA3n c\u1EE7a b\u1EA1n: '+alias;else caption.hidden=true;
   if(allowed(key)){action.href=paths[key];action.textContent=key==='root'?'Qu\u1EA3n l\xFD t\xE0i kho\u1EA3n':role==='root'&&key==='director'?'M\u1EDF b\xE1o c\xE1o v\xE0 duy\u1EC7t \u0111i\u1EC3m':'M\u1EDF trang '+roles[key];card.classList.add('active');}
   else{card.hidden=true;}
  }
  if(roleText)byId('help').hidden=true;
 }catch{
  error.hidden=false;error.textContent='Ch\u01B0a ki\u1EC3m tra \u0111\u01B0\u1EE3c phi\xEAn \u0111\u0103ng nh\u1EADp. ';
  const retry=document.createElement('button');retry.type='button';retry.className='retry';retry.textContent='Th\u1EED l\u1EA1i';retry.addEventListener('click',()=>location.reload());error.append(retry);
 }
}

byId('bootstrap-form').addEventListener('submit',async e=>{
 e.preventDefault();
 const btn=byId('boot-submit'),msg=byId('boot-status');
 if(btn.disabled)return;
 btn.disabled=true;msg.hidden=false;msg.className='status-msg';msg.textContent='\u0110ang kh\u1EDFi t\u1EA1o Admin Root\u2026';
 try{
  const res=await fetch('/api/auth/bootstrap',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({fullName:byId('boot-name').value.trim(),password:byId('boot-pwd').value})});
  const data=await res.json().catch(()=>({}));
  if(!res.ok||!data.ok)throw Error(data.error||'Kh\xF4ng th\u1EC3 kh\u1EDFi t\u1EA1o Admin Root.');
  msg.textContent='\u0110\xE3 kh\u1EDFi t\u1EA1o th\xE0nh c\xF4ng. \u0110ang m\u1EDF trang Qu\u1EA3n l\xFD t\xE0i kho\u1EA3n\u2026';
  saveTokenAndGo(data.token,'root');
 }catch(err){msg.className='status-msg error';msg.textContent=err.message;btn.disabled=false;}
});

byId('login-form').addEventListener('submit',async e=>{
 e.preventDefault();
 const btn=byId('login-submit'),msg=byId('login-status');
 if(btn.disabled)return;
 btn.disabled=true;msg.hidden=false;msg.className='status-msg';msg.textContent='\u0110ang \u0111\u0103ng nh\u1EADp\u2026';
 try{
  const res=await fetch('/api/auth/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({username:byId('login-username').value.trim().toLowerCase(),password:byId('login-password').value})});
  const data=await res.json().catch(()=>({}));
  if(!res.ok||!data.ok)throw Error(data.error||'T\xEAn \u0111\u0103ng nh\u1EADp ho\u1EB7c m\u1EADt kh\u1EA9u ch\u01B0a \u0111\xFAng.');
  msg.textContent='\u0110\u0103ng nh\u1EADp th\xE0nh c\xF4ng. \u0110ang chuy\u1EC3n trang\u2026';
  saveTokenAndGo(data.token,data.role);
 }catch(err){msg.className='status-msg error';msg.textContent=err.message;btn.disabled=false;}
});

byId('pw-activate-form').addEventListener('submit',async e=>{
 e.preventDefault();
 const btn=byId('act-submit'),msg=byId('act-status');
 if(btn.disabled)return;
 btn.disabled=true;msg.hidden=false;msg.className='status-msg';msg.textContent='\u0110ang k\xEDch ho\u1EA1t t\xE0i kho\u1EA3n\u2026';
 try{
  const payload={
   username:byId('act-username').value.trim().toLowerCase(),
   code:byId('act-code').value.trim(),
   password:byId('act-password').value
  };
  const fn=byId('act-fullname').value.trim();
  if(fn)payload.fullName=fn;
  const res=await fetch('/api/auth/activate-password',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});
  const data=await res.json().catch(()=>({}));
  if(!res.ok||!data.ok)throw Error(data.error||'Ch\u01B0a k\xEDch ho\u1EA1t \u0111\u01B0\u1EE3c t\xE0i kho\u1EA3n. Ki\u1EC3m tra l\u1EA1i t\xEAn \u0111\u0103ng nh\u1EADp v\xE0 m\xE3 k\xEDch ho\u1EA1t.');
  msg.textContent='\u0110\xE3 k\xEDch ho\u1EA1t v\xE0 l\u01B0u m\u1EADt kh\u1EA9u. \u0110ang m\u1EDF trang l\xE0m vi\u1EC7c\u2026';
  saveTokenAndGo(data.token,data.role);
 }catch(err){msg.className='status-msg error';msg.textContent=err.message;btn.disabled=false;}
});

byId('cgpt-activate-form').addEventListener('submit',async event=>{
 event.preventDefault();const button=byId('cgpt-submit');if(button.disabled)return;
 const name=byId('cgpt-username').value.trim().toLowerCase(),code=byId('cgpt-code').value.trim();
 const msg=byId('cgpt-status');msg.hidden=false;msg.className='status-msg';msg.textContent='\u0110ang k\xEDch ho\u1EA1t\u2026';button.disabled=true;
 try{
  const result=await fetch('/api/activate',{method:'POST',cache:'no-store',headers:{'Content-Type':'application/json'},body:JSON.stringify({username:name,code})});
  const data=await result.json().catch(()=>({}));
  if(!result.ok||!data.ok||!Object.hasOwn(paths,data.role))throw Error(typeof data.error==='string'?data.error:'Ch\u01B0a k\xEDch ho\u1EA1t \u0111\u01B0\u1EE3c t\xE0i kho\u1EA3n.');
  msg.textContent='\u0110\xE3 k\xEDch ho\u1EA1t. \u0110ang m\u1EDF trang l\xE0m vi\u1EC7c\u2026';location.replace(paths[data.role]);
 }catch(err){msg.className='status-msg error';msg.textContent=err.message;button.disabled=false;}
 finally{byId('cgpt-code').value='';}
});
showAccount();
<\/script>
</body></html>
`;var Da=`<!doctype html>
<html lang="vi"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light"><title>T\xE0i kho\u1EA3n nh\xE2n s\u1EF1 | IDS CRM</title>
<style>
:root{font:100%/1.5 Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:#17332f;background:#f2f6f4;--green:#09634f;--line:#cdded6;--muted:#496159}
*{box-sizing:border-box}[hidden]{display:none!important}body{margin:0}button,input,select,a{font:inherit}a{color:var(--green)}button,a{touch-action:manipulation}a:focus-visible,button:focus-visible,input:focus-visible,select:focus-visible,summary:focus-visible{outline:3px solid #d59631;outline-offset:3px}
header{background:#103b35;color:white;border-bottom:3px solid #7eba9c}.head{max-width:78rem;min-height:4.5rem;margin:auto;padding:.65rem 2rem;display:flex;align-items:center;flex-wrap:wrap;gap:.55rem 1rem}.brand{font-size:2rem;font-weight:850;font-style:italic;letter-spacing:-.06em;color:white;text-decoration:none}.name{border-left:1px solid #75a095;padding-left:.9rem;font-weight:650}.topnav{margin-left:auto;display:flex;align-items:center;flex-wrap:wrap;gap:.5rem}.topnav>a{display:inline-flex;align-items:center;min-height:2.55rem;border:1px solid #89a99c;border-radius:.5rem;padding:.4rem .8rem;color:white;background:none;font-size:.92rem;font-weight:600;cursor:pointer;text-decoration:none}
.topnav>a:hover{background:#174c43}
.session-menu{position:relative}
.session-menu summary{list-style:none;cursor:pointer;color:#fff;padding:.5rem .8rem;min-height:2.55rem;display:inline-flex;align-items:center;font-size:.93rem;font-weight:600;border:1px solid #89a99c;border-radius:.5rem;user-select:none}
.session-menu summary::-webkit-details-marker{display:none}
.session-menu summary::before{content:"\u25BE ";margin-right:.25rem;font-size:.8rem}
.session-panel{position:absolute;z-index:15;inset-inline-end:0;inset-block-start:calc(100% + .4rem);width:min(17rem,88vw);padding:1rem;background:#fff;color:#163c33;border:1px solid #aec8bd;border-radius:.6rem;box-shadow:0 .55rem 1.5rem #14362929}
.session-panel strong,.session-panel span,.session-panel a{display:block;overflow-wrap:anywhere}
.session-panel span{font-size:.88rem;color:var(--muted);margin:.2rem 0 .55rem}
.session-panel a{color:#075747;padding:.48rem 0;text-decoration:underline;text-underline-offset:3px;font-weight:600;font-size:.93rem}
.session-panel form{margin:0}
.session-panel button{width:100%;margin-top:.45rem}
main{max-width:78rem;margin:auto;padding:2.5rem 2rem 3rem}h1{margin:0 0 .25rem;font:500 clamp(2.2rem,4.2vw,3.6rem)/1.15 Georgia,"Times New Roman",serif;letter-spacing:-.035em}h2{font-size:1.35rem;margin:0;letter-spacing:-.015em}p{margin:.4rem 0}.lead{color:var(--muted);max-width:53rem;margin:.6rem 0 1.45rem;font-size:1.06rem}.layout{display:grid;grid-template-columns:minmax(17rem,.72fr) minmax(0,1.6fr);gap:1.2rem;align-items:start}
.panel{background:white;border:1px solid var(--line);border-radius:.75rem;padding:1.25rem;min-width:0}.sectionhead{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:.65rem;margin-bottom:1rem}.hint{font-size:.93rem;color:var(--muted);line-height:1.45}label{font-weight:640;display:block;margin:.85rem 0 .28rem}input,select{width:100%;height:2.8rem;padding:.5rem .65rem;border:1px solid #8ea79c;background:white;color:inherit;border-radius:.45rem}input[readonly]{color:#4d6257;background:#eff3f0}.field-hint{display:block;font-size:.87rem;color:var(--muted);margin-top:.3rem}.actions{display:flex;flex-wrap:wrap;gap:.5rem;margin:1.15rem 0 .25rem}button{border:1px solid #9bb2a6;color:#234339;background:white;min-height:2.65rem;border-radius:.5rem;padding:.4rem .75rem;cursor:pointer;font-weight:600}button.primary{background:var(--green);color:white;border-color:var(--green)}button:disabled{cursor:default;opacity:.6}.guidance{border-left:3px solid #73a089;background:#e9f3ed;margin-top:1rem;padding:.8rem 1rem;border-radius:.3rem}.guidance strong{font-size:.97rem}.guidance p{font-size:.92rem;margin:.2rem 0;color:#344f41}
.pwd-row{display:flex;gap:.4rem}.pwd-row input{flex:1}.pwd-row button{flex:none;min-height:2.8rem;padding:0 .7rem;font-size:.88rem}
.search{margin:0 0 1rem}.search label{margin:0 0 .3rem;font-size:.93rem}.table-scroll{overflow-x:auto}table{width:100%;border-collapse:collapse;text-align:left}th{background:#eaf2ed;font-size:.87rem;color:#375346}th,td{border-bottom:1px solid #dce7df;padding:.65rem .52rem;vertical-align:middle}td{font-size:.94rem}.email{overflow-wrap:anywhere;line-height:1.35}.status{display:inline-block;border-radius:.4rem;padding:.2rem .45rem;line-height:1.3;color:#225a3c;background:#e5f1e9;font-size:.86rem;font-weight:650}.off{color:#6d4523;background:#f4ebdf}.edit{min-height:2.45rem;color:var(--green);padding:.26rem .55rem;font-size:.88rem}.message{border-left:3px solid var(--green);background:#e7f2ec;padding:.55rem .8rem;border-radius:.3rem;overflow-wrap:anywhere}.error{border-color:#a64b2f;background:#faeee7;color:#783b27}.empty{padding:.85rem .2rem;color:var(--muted)}.skip{position:absolute;top:-100vh}.skip:focus{top:.5rem;left:.5rem;background:white;padding:.6rem;z-index:2}
button:focus-visible,output:focus-visible{outline:3px solid #d59631;outline-offset:3px}.account-id{font-weight:700;letter-spacing:.015em}.subline{display:block;font-size:.86rem;color:var(--muted);margin-top:.12rem}.pill{background:#f3ede3;color:#75542c}.row-actions{display:flex;align-items:center;gap:.33rem;flex-wrap:wrap}.row-actions button{white-space:nowrap}.code-panel{background:#e7f2ec;border:1px solid #a4c6b6;border-radius:.65rem;padding:1rem;margin-top:1rem}.code-panel output{font:600 1.1rem/1.5 ui-monospace,SFMono-Regular,Consolas,monospace;overflow-wrap:anywhere;user-select:all;display:block;background:white;border:1px solid #c7d8cf;border-radius:.4rem;padding:.65rem;margin:.6rem 0;color:#17332f}.code-panel h3{font-size:1.05rem;margin:0}.rowaction button{font-size:.86rem}.rowaction{min-width:7.5rem}
@media(max-width:940px){main{padding:1.8rem 1rem}.head{padding:.65rem 1rem}.layout{grid-template-columns:1fr}}
@media(max-width:760px){.panel{padding:1rem}.head{gap:.4rem .7rem}.table-scroll{border:0}table,tbody{display:block}thead{display:none}tr{display:grid;grid-template-columns:1fr auto;align-items:center;border-top:1px solid #d5e2d9;gap:.3rem .75rem;padding:.65rem 0}tbody td{border:0;padding:0}.email{font-size:1rem;font-weight:650;grid-column:1}.role{grid-column:1}.state{grid-column:2;grid-row:1;text-align:right}.rowaction{grid-column:2;grid-row:2;text-align:right}}
@media(max-width:480px){.table-scroll{overflow:visible}.rowaction{grid-column:1 / -1;grid-row:3}.row-actions{justify-content:flex-start}.topnav{width:100%;margin:0}}
@media print{#code-panel{display:none!important}}
</style></head><body>
<a class="skip" href="#main">\u0110\u1EBFn ph\u1EA7n qu\u1EA3n l\xFD t\xE0i kho\u1EA3n</a>
<header><div class="head">
  <a class="brand" id="brandHome" href="/">IDS</a>
  <span class="name">Admin Root \xB7 Nh\xE2n s\u1EF1</span>
  <nav class="topnav" aria-label="\u0110i\u1EC1u h\u01B0\u1EDBng Admin Root">
    <a id="navSale" href="/sale">Kh\xF4ng gian Sale</a>
    <a id="navProposals" href="/director#proposals">Duy\u1EC7t m\u1EDF \u0111i\u1EC3m</a>
    <a id="navDirector" href="/director">B\xE1o c\xE1o \u0111i\u1EC1u h\xE0nh</a>
    <a id="navAdmin" href="/admin">Sale Admin</a>
    <details class="session-menu">
      <summary>T\xE0i kho\u1EA3n</summary>
      <div class="session-panel">
        <strong id="sessionRole">Admin Root</strong>
        <span id="sessionIdentity">adminroot</span>
        <a id="mySpaceLink" href="/login">Kh\xF4ng gian c\u1EE7a t\xF4i</a>
        <form id="logoutForm" action="/api/auth/logout" method="post" target="_top"><button type="submit">\u0110\u0103ng xu\u1EA5t</button></form>
      </div>
    </details>
  </nav>
</div></header>
<main id="main"><h1>T\xE0i kho\u1EA3n nh\xE2n s\u1EF1</h1><p class="lead">Qu\u1EA3n l\xFD h\u1ECD v\xE0 t\xEAn, vai tr\xF2, m\u1EADt kh\u1EA9u \u0111\u0103ng nh\u1EADp tr\u1EF1c ti\u1EBFp ho\u1EB7c c\u1EA5p m\xE3 k\xEDch ho\u1EA1t 24 gi\u1EDD cho t\u1EEBng nh\xE2n s\u1EF1.</p>
<div class="layout">
<div><section class="panel" aria-labelledby="form-title"><h2 id="form-title">Th\xEAm t\xEAn \u0111\u0103ng nh\u1EADp</h2>
<form id="account-form"><label for="username">T\xEAn \u0111\u0103ng nh\u1EADp IDS</label><input id="username" type="text" required autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="V\xED d\u1EE5: salerep03" maxlength="40">
<label for="fullName">H\u1ECD v\xE0 t\xEAn</label><input id="fullName" name="fullName" type="text" maxlength="120" autocomplete="off" placeholder="V\xED d\u1EE5: Nguy\u1EC5n V\u0103n A">
<label for="role">Vai tr\xF2</label><select id="role" required><option value="">Ch\u1ECDn vai tr\xF2</option><option value="root" hidden disabled>Admin Root</option><option value="sale">Sale</option><option value="supervisor">Gi\xE1m s\xE1t</option><option value="director">Gi\xE1m \u0111\u1ED1c</option><option value="saleadmin">Sale Admin</option></select>
<div id="rep-field" hidden><label for="rep">M\xE3 Sale ph\u1EE5 tr\xE1ch</label><input id="rep" type="text" list="rep-options" autocomplete="off" maxlength="40" aria-describedby="rep-hint"><datalist id="rep-options"></datalist><span class="field-hint" id="rep-hint">D\xF9ng m\xE3 Sale trong h\u1ED3 s\u01A1 kh\xE1ch h\xE0ng.</span></div>
<label for="password">M\u1EADt kh\u1EA9u \u0111\u0103ng nh\u1EADp <span style="font-weight:400;color:var(--muted)">(t\xF9y ch\u1ECDn)</span></label>
<div class="pwd-row">
  <input id="password" type="password" minlength="8" maxlength="128" autocomplete="new-password" placeholder="T\u1ED1i thi\u1EC3u 8 k\xFD t\u1EF1 (\u0111\u1EC3 tr\u1ED1ng n\u1EBFu c\u1EA5p m\xE3)">
  <button type="button" id="toggle-pwd" aria-controls="password" aria-pressed="false">Hi\u1EC7n</button>
</div>
<span class="field-hint">\u0110\u1EB7t m\u1EADt kh\u1EA9u \u0111\u1EC3 nh\xE2n s\u1EF1 \u0111\u0103ng nh\u1EADp tr\u1EF1c ti\u1EBFp, ho\u1EB7c \u0111\u1EC3 tr\u1ED1ng v\xE0 b\u1EA5m <b>C\u1EA5p m\xE3</b> m\u1ED9t l\u1EA7n.</span>
<div id="status-field" hidden><label for="status">Quy\u1EC1n truy c\u1EADp</label><select id="status"><option value="active">Cho ph\xE9p truy c\u1EADp</option><option value="disabled">Ng\u1EEBng truy c\u1EADp</option></select></div>
<div class="actions"><button id="save" class="primary" type="submit" disabled>L\u01B0u t\xE0i kho\u1EA3n</button><button id="cancel" type="button" hidden>H\u1EE7y ch\u1EC9nh s\u1EEDa</button></div></form>
<p id="feedback" class="message" role="status" aria-live="polite" hidden></p></section>
<aside class="guidance"><strong>Hai c\xE1ch giao t\xE0i kho\u1EA3n cho nh\xE2n s\u1EF1</strong><p>1. <b>\u0110\u1EB7t m\u1EADt kh\u1EA9u tr\u1EF1c ti\u1EBFp</b> ngay tr\xEAn bi\u1EC3u m\u1EABu \u0111\u1EC3 nh\xE2n s\u1EF1 \u0111\u0103ng nh\u1EADp t\u1EA1i trang \u0110\u0103ng nh\u1EADp IDS CRM.<br>2. Ho\u1EB7c ch\u1ECDn <b>C\u1EA5p m\xE3</b> (hi\u1EC7u l\u1EF1c 24 gi\u1EDD) \u0111\u1EC3 nh\xE2n s\u1EF1 t\u1EF1 k\xEDch ho\u1EA1t v\xE0 t\u1EF1 \u0111\u1EB7t m\u1EADt kh\u1EA9u ri\xEAng.</p><a id="openLoginLink" href="/login">M\u1EDF trang \u0111\u0103ng nh\u1EADp</a></aside></div>
<section class="panel" aria-labelledby="list-title"><div class="sectionhead"><h2 id="list-title">Danh s\xE1ch t\xE0i kho\u1EA3n IDS</h2><button id="refresh" type="button">T\u1EA3i l\u1EA1i</button></div>
<div class="search"><label for="search">T\xECm t\xE0i kho\u1EA3n</label><input id="search" type="search" placeholder="T\xEAn \u0111\u0103ng nh\u1EADp, t\xEAn nh\xE2n s\u1EF1 ho\u1EB7c m\xE3 Sale" autocomplete="off"></div>
<p id="load-status" role="status" class="hint">\u0110ang t\u1EA3i danh s\xE1ch\u2026</p>
<section class="code-panel" id="code-panel" hidden aria-labelledby="code-caption"><h3 id="code-caption">M\xE3 k\xEDch ho\u1EA1t v\u1EEBa c\u1EA5p</h3><p id="code-person"></p><output id="issued-code" tabindex="0" aria-label="M\xE3 k\xEDch ho\u1EA1t"></output><p id="deadline" class="hint"></p><div class="actions"><button type="button" id="copy-code" class="primary">Sao ch\xE9p m\xE3</button><button type="button" id="close-code">\u0110\xF3ng</button></div><p id="copy-status" class="hint" role="status"></p></section>
<div class="table-scroll"><table aria-label="Danh s\xE1ch t\xEAn \u0111\u0103ng nh\u1EADp"><thead><tr><th scope="col">T\xE0i kho\u1EA3n</th><th scope="col">Vai tr\xF2</th><th scope="col">Tr\u1EA1ng th\xE1i</th><th scope="col">Thao t\xE1c</th></tr></thead><tbody id="rows"></tbody></table></div>
<noscript><p class="message error">B\u1EADt JavaScript \u0111\u1EC3 qu\u1EA3n l\xFD t\xE0i kho\u1EA3n.</p></noscript></section>
</div></main>
<script>
'use strict';
(() => {
 if (document.documentElement.dataset.demo) return;
 const nativeFetch = window.fetch.bind(window);
 const p = new URLSearchParams(location.search);
 if (p.has('api')) {
  const v = (p.get('api') || '').trim().replace(/\\/$/, '');
  try { if (!v || v === 'reset') localStorage.removeItem('ids-crm-api-origin'); else if (/^https?:\\/\\//i.test(v)) localStorage.setItem('ids-crm-api-origin', v); } catch {}
 }
 let apiOrigin = '';
 try { apiOrigin = localStorage.getItem('ids-crm-api-origin') || ''; } catch {}
 window.idsApiUrl = path => (apiOrigin && path.startsWith('/')) ? apiOrigin + path : path;
 if (apiOrigin && apiOrigin !== location.origin) {
  window.fetch = (input, init = {}) => {
   const raw = typeof input === 'string' ? input : input.url;
   const u = new URL(raw, location.href);
   if (u.origin === location.origin && (u.pathname.startsWith('/api/') || u.pathname.startsWith('/templates/'))) {
    const headers = new Headers(init.headers || (input instanceof Request ? input.headers : undefined));
    try { const t = sessionStorage.getItem('ids-crm-auth-token'); if (t && !headers.has('Authorization')) headers.set('Authorization', 'Bearer ' + t); } catch {}
    return nativeFetch(apiOrigin + u.pathname + u.search, { ...init, headers, mode: 'cors' });
   }
   return nativeFetch(input, init);
  };
 }
})();
const $=id=>document.getElementById(id);
const cleanEmail=e=>(e&&!/@(example\\.invalid|ids\\.local)$/i.test(e))?e:'';
const roles={sale:'Sale',director:'Gi\xE1m \u0111\u1ED1c',supervisor:'Gi\xE1m s\xE1t',saleadmin:'Sale Admin',root:'Admin Root'};
let accounts=[],repNames=new Map(),editing=null,ready=false,busy=false,loading=false;
const dateText=x=>new Intl.DateTimeFormat('vi-VN',{dateStyle:'short',timeStyle:'short',timeZone:'Asia/Ho_Chi_Minh'}).format(new Date(x));
function note(s,error=false){const out=$('feedback');out.hidden=!s;out.textContent=s;out.className=error?'message error':'message';}
function clearCode(){$('code-panel').hidden=true;$('issued-code').textContent='';$('copy-status').textContent='';$('code-person').textContent='';$('deadline').textContent='';}
function fields(){
 $('role').disabled=Boolean(editing?.bootstrap);
 const sale=$('role').value==='sale';$('rep-field').hidden=!sale;$('rep').required=sale;$('rep').disabled=!sale;
 $('save').disabled=!ready||busy||loading;$('refresh').disabled=busy||loading;$('cancel').disabled=busy||loading;
}
function resetForm(){
 editing=null;$('account-form').reset();$('username').readOnly=false;$('cancel').hidden=true;
 $('password').type='password';$('toggle-pwd').textContent='Hi\u1EC7n';$('toggle-pwd').setAttribute('aria-pressed','false');
 $('form-title').textContent='Th\xEAm t\xEAn \u0111\u0103ng nh\u1EADp';$('save').textContent='L\u01B0u t\xE0i kho\u1EA3n';$('status-field').hidden=true;fields();
}
function edit(account){
 clearCode();editing={...account};note('');$('username').value=account.username;$('username').readOnly=true;
 $('fullName').value=account.fullName||'';$('password').value='';
 $('role').value=account.role;$('rep').value=account.rep||'';$('status').value=account.active?'active':'disabled';
 $('form-title').textContent='Ch\u1EC9nh s\u1EEDa '+account.username;$('save').textContent='L\u01B0u thay \u0111\u1ED5i';$('status-field').hidden=Boolean(account.bootstrap);$('cancel').hidden=false;fields();$('fullName').focus();
}
function cell(row,cls,value){const td=document.createElement('td');td.className=cls;if(typeof value==='string')td.textContent=value;else td.append(value);row.append(td);}
function action(title,account,fn){const btn=document.createElement('button');btn.type='button';btn.className='edit';btn.textContent=title;btn.setAttribute('aria-label',title+' cho '+account.username);btn.disabled=busy||loading||!ready;btn.addEventListener('click',()=>fn(account));return btn;}
function canIssueCode(a){return a.active&&!a.bootstrap&&(!a.bound||a.hasPassword);}
function pendingCode(a){return Boolean(a.expiresAt&&Number.isFinite(Date.parse(a.expiresAt))&&Date.parse(a.expiresAt)>Date.now());}
function renderList(){
 const term=$('search').value.trim().toLocaleLowerCase('vi');const visible=accounts.filter(a=>[a.username,a.fullName,a.rep,roles[a.role]].some(x=>String(x||'').toLocaleLowerCase('vi').includes(term)));
 $('rows').replaceChildren();
 for(const a of visible){
  const tr=document.createElement('tr');const account=document.createElement('div'),name=document.createElement('strong'),sub=document.createElement('span');
  name.className='account-id';name.textContent=a.username;account.append(name);sub.className='subline';
  sub.textContent=[a.fullName,a.rep].filter(Boolean).join(' \xB7 ');
  if(sub.textContent)account.append(sub);
  const badge=document.createElement('span');badge.className='status';
  if(!a.active){badge.classList.add('off');badge.textContent='\u0110\xE3 ng\u1EEBng';}
  else if(a.bootstrap)badge.textContent=a.hasPassword?'Ch\u1EE7 s\u1EDF h\u1EEFu \xB7 C\xF3 m\u1EADt kh\u1EA9u':'Ch\u1EE7 s\u1EDF h\u1EEFu';
  else if(a.hasPassword)badge.textContent='\u0110\xE3 \u0111\u1EB7t m\u1EADt kh\u1EA9u';
  else if(a.bound)badge.textContent='\u0110\xE3 k\xEDch ho\u1EA1t';
  else{badge.classList.add('pill');badge.textContent=pendingCode(a)?'\u0110\xE3 c\u1EA5p m\xE3':a.expiresAt?'M\xE3 h\u1EBFt h\u1EA1n':'Ch\u01B0a k\xEDch ho\u1EA1t';}
  cell(tr,'email',account);cell(tr,'role',roles[a.role]||'');cell(tr,'state',badge);
  const buttons=document.createElement('div');buttons.className='row-actions';
  if(a.bootstrap)buttons.append(action('S\u1EEDa h\u1ED3 s\u01A1 / m\u1EADt kh\u1EA9u',a,edit));
  else{
   if(canIssueCode(a))buttons.append(action(pendingCode(a)?'C\u1EA5p l\u1EA1i m\xE3':'C\u1EA5p m\xE3',a,issue));
   buttons.append(action('Ch\u1EC9nh s\u1EEDa',a,edit));
   if(a.bound||a.hasPassword)buttons.append(action('\u0110\u1EB7t l\u1EA1i',a,unbind));
  }
  cell(tr,'rowaction',buttons);$('rows').append(tr);
 }
 $('load-status').textContent=visible.length?visible.length+' t\xE0i kho\u1EA3n':(term?'Kh\xF4ng t\xECm th\u1EA5y t\xE0i kho\u1EA3n ph\xF9 h\u1EE3p.':'Ch\u01B0a c\xF3 t\xE0i kho\u1EA3n n\xE0o.');
}
async function response(res){const data=await res.json().catch(()=>({}));if(!res.ok){throw Error(typeof data.error==='string'?data.error:res.status===409?'T\xE0i kho\u1EA3n \u0111\xE3 thay \u0111\u1ED5i. T\u1EA3i l\u1EA1i danh s\xE1ch tr\u01B0\u1EDBc khi ti\u1EBFp t\u1EE5c.':'Kh\xF4ng ho\xE0n t\u1EA5t \u0111\u01B0\u1EE3c y\xEAu c\u1EA7u. Vui l\xF2ng th\u1EED l\u1EA1i.');}return data;}
async function post(data){return response(await fetch('/api/usernames',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),cache:'no-store'}));}
async function loadSessionInfo(){
 try{
  const s=await response(await fetch('/api/session',{cache:'no-store'}));
  if($('sessionIdentity'))$('sessionIdentity').textContent=[s.fullName,s.username,cleanEmail(s.email)].filter(Boolean).join(' \xB7 ')||'adminroot';
  const logoutForm=$('logoutForm');
  if(logoutForm&&!document.documentElement.dataset.demo){
   if(s.authSource==='chatgpt')logoutForm.action='/signout-with-chatgpt?return_to=%2Flogin';
   else{
    logoutForm.action='/api/auth/logout';
    logoutForm.onsubmit=()=>{try{sessionStorage.removeItem('ids-crm-auth-token')}catch{}};
   }
  }
 }catch{}
}
async function load(){
 if(loading)return;loading=true;ready=false;$('load-status').textContent='\u0110ang t\u1EA3i danh s\xE1ch\u2026';fields();
 try{const data=await response(await fetch('/api/usernames',{cache:'no-store'}));
  accounts=Array.isArray(data.accounts)?data.accounts:[];repNames=new Map((data.reps||[]).map(r=>[r.code,r.name]));$('rep-options').replaceChildren();
  for(const [code,name] of repNames){const option=document.createElement('option');option.value=code;option.label=name||code;$('rep-options').append(option);}ready=true;
 }catch(err){accounts=[];note(err.message,true);}
 finally{loading=false;renderList();if(!ready)$('load-status').textContent='Ch\u01B0a t\u1EA3i \u0111\u01B0\u1EE3c danh s\xE1ch.';fields();}
}
async function mutate(work){
 if(!ready||busy||loading)return;
 busy=true;fields();renderList();
 try{await work();await load();}
 catch(err){note(err.message||'Kh\xF4ng th\u1EC3 k\u1EBFt n\u1ED1i m\xE1y ch\u1EE7.',true);}
 finally{busy=false;fields();renderList();if(!ready)$('load-status').textContent='Ch\u01B0a t\u1EA3i \u0111\u01B0\u1EE3c danh s\xE1ch.';}
}
async function issue(a){
 if(pendingCode(a)&&!window.confirm('C\u1EA5p m\xE3 m\u1EDBi cho '+a.username+' v\xE0 thu h\u1ED3i m\xE3 \u0111\xE3 c\u1EA5p tr\u01B0\u1EDBc \u0111\xF3?'))return;
 clearCode();note('');
 await mutate(async()=>{
  const data=await post({action:'issue',username:a.username,version:a.version});
  if(typeof data.code!=='string'||!data.code)throw Error('Kh\xF4ng nh\u1EADn \u0111\u01B0\u1EE3c m\xE3. Vui l\xF2ng t\u1EA3i l\u1EA1i tr\u01B0\u1EDBc khi c\u1EA5p l\u1EA1i.');
  $('code-person').textContent='T\xEAn \u0111\u0103ng nh\u1EADp: '+a.username+(a.rep?' \xB7 M\xE3 Sale '+a.rep:'');
  $('issued-code').textContent=data.code;
  $('deadline').textContent='H\u1EBFt h\u1EA1n l\xFAc '+dateText(data.expiresAt)+' (gi\u1EDD Vi\u1EC7t Nam). Nh\xE2n s\u1EF1 d\xF9ng m\xE3 n\xE0y \u0111\u1EC3 \u0111\u1EB7t m\u1EADt kh\u1EA9u ho\u1EB7c k\xEDch ho\u1EA1t t\xE0i kho\u1EA3n.';
  $('code-panel').hidden=false;$('issued-code').focus();
 });
}
async function unbind(a){
 if(!window.confirm('\u0110\u1EB7t l\u1EA1i th\xF4ng tin \u0111\u0103ng nh\u1EADp & li\xEAn k\u1EBFt c\u1EE7a '+a.username+'? Ng\u01B0\u1EDDi \u0111ang d\xF9ng s\u1EBD c\u1EA7n m\u1EADt kh\u1EA9u m\u1EDBi ho\u1EB7c m\xE3 k\xEDch ho\u1EA1t m\u1EDBi.'))return;
 clearCode();
 await mutate(async()=>{await post({action:'reset',username:a.username,version:a.version});resetForm();note('\u0110\xE3 \u0111\u1EB7t l\u1EA1i li\xEAn k\u1EBFt v\xE0 phi\xEAn \u0111\u0103ng nh\u1EADp c\u1EE7a '+a.username+'.');});
}
$('toggle-pwd').addEventListener('click',()=>{
 const show=$('password').type==='password';
 $('password').type=show?'text':'password';
 $('toggle-pwd').textContent=show?'\u1EA8n':'Hi\u1EC7n';
 $('toggle-pwd').setAttribute('aria-pressed',String(show));
});
$('account-form').addEventListener('submit',async event=>{
 event.preventDefault();if(!ready||busy||loading)return;
 const username=$('username').value.trim().toLowerCase(),role=$('role').value;
 if(!/^[a-z][a-z0-9_.-]{2,39}$/.test(username)){note('T\xEAn \u0111\u0103ng nh\u1EADp c\u1EA7n 3\u201340 k\xFD t\u1EF1, b\u1EAFt \u0111\u1EA7u b\u1EB1ng ch\u1EEF c\xE1i th\u01B0\u1EDDng.',true);return;}
 if(!editing&&accounts.some(a=>a.username===username)){note('T\xEAn \u0111\u0103ng nh\u1EADp \u0111\xE3 c\xF3. Ch\u1ECDn Ch\u1EC9nh s\u1EEDa t\u1EA1i \u0111\xFAng t\xE0i kho\u1EA3n.',true);return;}
 const fullName=$('fullName').value.trim();
 const password=$('password').value;
 if(password&&password.length<8){note('M\u1EADt kh\u1EA9u c\u1EA7n t\u1ED1i thi\u1EC3u 8 k\xFD t\u1EF1.',true);$('password').focus();return;}
 if(!fullName&&(editing?.bootstrap||editing?.fullName||$('fullName').value)&&!password){
  note('Vui l\xF2ng nh\u1EADp h\u1ECD v\xE0 t\xEAn.',true);$('fullName').focus();return;
 }
 const active=!editing||editing.bootstrap||$('status').value==='active';
 const rep=role==='sale'?$('rep').value.trim():'';
 const roleUnchanged=editing&&(editing.bootstrap||(role===editing.role&&rep===(editing.rep||'')&&active===editing.active));
 if(roleUnchanged&&fullName===(editing.fullName||'')&&!password){note('Th\xF4ng tin t\xE0i kho\u1EA3n ch\u01B0a thay \u0111\u1ED5i.');return;}
 if(editing?.active&&!active&&!window.confirm('Ng\u1EEBng quy\u1EC1n truy c\u1EADp CRM c\u1EE7a '+username+'?'))return;
 let change;
 if(roleUnchanged && !fullName && password){
  change={action:'set-password',username,password,version:editing.version};
 } else if(roleUnchanged){
  change={action:'rename',username,fullName:fullName||editing.fullName||'Admin Root',version:editing.version};
  if(password)change.password=password;
 } else {
  change={action:'save',username,role,rep,active,version:editing?editing.version:0};
  if(fullName&&fullName!==(editing?.fullName||''))change.fullName=fullName;
  if(password)change.password=password;
 }
 clearCode();
 await mutate(async()=>{
  await post(change);
  resetForm();note(password?'\u0110\xE3 l\u01B0u t\xE0i kho\u1EA3n v\xE0 c\u1EADp nh\u1EADt m\u1EADt kh\u1EA9u cho '+username+'.':'\u0110\xE3 l\u01B0u t\xE0i kho\u1EA3n '+username+'.');
 });
});
$('close-code').addEventListener('click',clearCode);
$('copy-code').addEventListener('click',async()=>{
 if(!$('issued-code').textContent)return;
 try{await navigator.clipboard.writeText($('issued-code').textContent);$('copy-status').textContent='\u0110\xE3 sao ch\xE9p m\xE3.';}
 catch{$('copy-status').textContent='Ch\u1ECDn v\xE0 sao ch\xE9p m\xE3 \u0111ang hi\u1EC3n th\u1ECB \u1EDF tr\xEAn.';$('issued-code').focus();}
});
$('refresh').addEventListener('click',()=>{if(!busy&&!loading){clearCode();note('');resetForm();load();}});
$('cancel').addEventListener('click',()=>{resetForm();note('');$('username').focus();});
$('search').addEventListener('input',()=>{if(ready)renderList();});$('role').addEventListener('change',fields);
window.addEventListener('pagehide',clearCode);
loadSessionInfo();
load();
<\/script></body></html>
`;var Aa=`<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#074d49">
<title>IDS \xB7 Kh\xF4ng gian Sale</title>
<style>
:root{color-scheme:light;--ink:#183a38;--green:#075952;--muted:#4a6561;--border:#ccdad5;--base:#f3f7f4;--white:#fff;font:100%/1.5 Inter,system-ui,-apple-system,"Segoe UI",sans-serif;color:var(--ink);background:var(--base)}
*{box-sizing:border-box}body{margin:0}[hidden]{display:none!important}.frame{width:min(74rem,calc(100% - 3rem));margin:auto}
a{color:var(--green)}button,input,select,textarea{font:inherit;color:inherit}
button,.button{cursor:pointer;min-height:2.75rem;padding:.48rem .9rem;border-radius:.55rem;background:white;border:1px solid #a7beb6;font-weight:600}
button:hover,.button:hover{background:#eaf2ee}button:disabled{opacity:.5;cursor:default}
.primary{background:var(--green);color:white;border-color:var(--green)}.primary:hover{background:#094b45}
:focus-visible{outline:3px solid #a06d13;outline-offset:3px}
.bar{background:#103b35;color:#fff;border-bottom:3px solid #7eba9c}
.bar>.frame{display:flex;align-items:center;min-height:4.25rem;gap:.9rem;flex-wrap:wrap;padding:.45rem 0}
.brand{font-size:2rem;font-style:italic;letter-spacing:-.06em;font-weight:850;color:#fff;text-decoration:none;line-height:1}
.brand-block{border-left:1px solid #638581;padding-left:.85rem;display:grid;line-height:1.25}
.brandline{font-size:.76rem;color:#b9d8ce;text-transform:uppercase;letter-spacing:.06em;font-weight:700}
.brandname{font-size:.92rem;color:#fff;font-weight:650}
.portal-link{margin-left:auto;color:#fff;text-decoration:none;border:1px solid #71968c;border-radius:.45rem;padding:.55rem .75rem;font-size:.9rem;font-weight:600}
.portal-link:hover{background:#174c43}
.session-menu{position:relative;margin-left:auto}
.portal-link:not([hidden])+.session-menu{margin-left:0}
.session-menu summary{list-style:none;cursor:pointer;color:#fff;padding:.55rem .8rem;font-size:.94rem;font-weight:600;border:1px solid #71968c;border-radius:.45rem;user-select:none}
.session-menu summary::-webkit-details-marker{display:none}
.session-menu summary::before{content:"\u25BE ";font-size:.8rem}
.session-panel{position:absolute;z-index:15;inset-inline-end:0;inset-block-start:calc(100% + .4rem);width:min(17.5rem,88vw);padding:1rem;background:#fff;color:#163c33;border:1px solid #aec8bd;border-radius:.6rem;box-shadow:0 .55rem 1.5rem #14362929}
.session-panel strong,.session-panel span,.session-panel a{display:block;overflow-wrap:anywhere}
.session-panel span{font-size:.88rem;color:var(--muted);margin:.2rem 0 .55rem}
.session-panel a{color:#075747;padding:.5rem 0;text-decoration:underline;text-underline-offset:3px;font-weight:600;font-size:.93rem}
.session-panel form{margin:0}
.session-panel button{width:100%;margin-top:.45rem;color:var(--green);background:#fff;border-color:#a7beb6}
main{padding:1.55rem 0 3rem}.titlebar,.section-head,.row,.actions{display:flex;gap:.75rem;flex-wrap:wrap;align-items:center;justify-content:space-between}
h1,h2,h3,p{margin:0}h1{font-size:clamp(1.75rem,4vw,2.4rem);line-height:1.15;letter-spacing:-.035em}h2{font-size:1.35rem}h3{font-size:1.06rem}.muted,small{color:var(--muted)}small{font-size:.89rem}.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:.8rem;margin:1.25rem 0}
.stat,.panel,.dialog{border:1px solid var(--border);border-radius:.8rem;background:var(--white)}.stat{padding:.85rem 1rem}.stat strong{display:block;font-size:1.4rem}
.tabs{display:flex;gap:.3rem;flex-wrap:wrap;margin:1rem 0 .7rem}.tabs button{border-color:transparent;background:transparent;color:var(--muted)}.tabs [aria-pressed="true"]{color:var(--green);background:#dcebe4;border-color:#bed3c8}
.panel{padding:clamp(.9rem,2vw,1.5rem)}.filters{display:flex;align-items:end;flex-wrap:wrap;gap:.65rem;margin:.9rem 0}.filters label{min-width:min(100%,12rem)}.grow{flex:1}
label{display:grid;gap:.25rem;color:#31534e;font-size:.93rem;font-weight:600}input,select,textarea{width:100%;padding:.55rem .65rem;border:1px solid #a8beb5;border-radius:.48rem;background:white;font-size:1rem;min-height:2.75rem}textarea{resize:vertical;min-height:5.5rem}
.list{display:grid;gap:.55rem}.item{padding:.85rem 1rem;border:1px solid var(--border);border-radius:.6rem;background:#fff;overflow-wrap:anywhere}.item p,.item small{margin-top:.3rem}.item small{display:block}.line{white-space:pre-line}
.link{border:0;padding:.15rem 0;min-height:2rem;color:var(--green);background:transparent;text-align:left;text-decoration:underline;text-underline-offset:.16em}.tag{font-size:.86rem;color:var(--green);background:#e7f1ea;border-radius:1rem;padding:.18rem .62rem}
.photo{display:block;margin-top:.55rem;width:fit-content}.photo img{width:6rem;height:4.1rem;object-fit:cover;border-radius:.4rem}
.empty{padding:1.15rem;background:#f5f8f6;border-radius:.55rem;color:var(--muted)}.status{margin:.7rem 0;color:var(--green)}.error{color:#9e3027}.error:empty,.status:empty{display:none}.paging{display:flex;gap:.7rem;align-items:center;justify-content:flex-end;margin-top:.85rem}
dialog{color:inherit;border:1px solid var(--border);border-radius:1rem;width:min(42rem,calc(100vw - 1.5rem));padding:0;max-height:90dvh;overflow:auto}dialog::backdrop{background:rgba(10,38,35,.58)}
.dialog-body{padding:1.15rem}.dialog-head{position:sticky;top:0;padding:.8rem 1.15rem;background:white;border-bottom:1px solid var(--border);z-index:1}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:.8rem}.wide{grid-column:1/-1}.form-footer{display:flex;justify-content:flex-end;gap:.55rem;margin-top:1rem}
dl{display:grid;grid-template-columns:minmax(6rem,.65fr) 1fr;gap:.35rem .75rem;margin:.65rem 0}dt{color:var(--muted)}dd{margin:0;overflow-wrap:anywhere}.customer-detail h3{margin-top:1rem}
.camera{padding:.85rem;border:1px dashed #91afa1;border-radius:.6rem}.camera p{font-size:.92rem;margin:.2rem 0 .55rem}.camera video,.camera img{display:block;max-width:100%;max-height:13rem;border-radius:.4rem;margin-bottom:.55rem}
#reload{margin-bottom:.6rem}.skip{position:absolute;left:-999rem}.skip:focus{left:1rem;top:.5rem;padding:.3rem;background:white;z-index:4}
@media(max-width:43rem){.frame{width:calc(100% - 1.45rem)}.bar>.frame{gap:.55rem}.stats{gap:.42rem}.stat{padding:.6rem .55rem}.stat span{font-size:.9rem}.titlebar .actions{width:100%;justify-content:flex-start}.grid{grid-template-columns:1fr}.tabs{gap:0}.tabs button{padding:.4rem .55rem}.item{padding:.7rem}.section-head{align-items:start}.brand-block{display:none}}
.scope{display:grid;grid-template-columns:auto minmax(12rem,23rem) auto;align-items:center;gap:.5rem 1rem;margin:1rem 0;padding:1rem;border:1px solid #a8c8b9;border-inline-start:4px solid var(--green);background:#eaf4ee;border-radius:.6rem}.scope p{grid-row:2;grid-column:1/-1;font-size:.94rem}.scope a{grid-column:3;grid-row:1;justify-self:end}.gallery{display:flex;flex-wrap:wrap;gap:.5rem}.gallery img{width:6rem;height:4.2rem;border-radius:.35rem;object-fit:cover}.gallery:not(:empty){margin:.55rem 0}.gallery .photo{margin:0}.decision{padding:.3rem .6rem;border-inline-start:3px solid var(--border);font-size:.93rem}.scope[hidden]{display:none!important}
@media(max-width:42rem){.scope{grid-template-columns:minmax(0,1fr) auto}.scope label{grid-column:1}.scope select{grid-row:2;grid-column:1/-1}.scope p{grid-row:3}.scope a{grid-column:2}}
.buy-outcome{min-width:0;margin:0;padding:.8rem 1rem;border:1px solid var(--border);border-radius:.6rem}.buy-outcome legend{font-weight:700;padding:0 .25rem}.outcome-choices{display:flex;gap:.55rem;flex-wrap:wrap}.outcome-choices label{display:flex;align-items:center;gap:.5rem;padding:.5rem .8rem;border:1px solid #b3c8c0;border-radius:.5rem;cursor:pointer;font-size:1rem}.outcome-choices label:has(:checked){background:#e4f1eb;border-color:#137060}.outcome-choices input{width:1.1rem;height:1.1rem;min-height:0;margin:0;accent-color:var(--green)}.reason-field{margin-top:.8rem}.reason-field small{display:block}.reason-field .link{margin-top:.15rem}
.trade{display:grid;gap:.65rem;min-width:0}.trade-block{border:1px solid var(--border);border-radius:.6rem;padding:0 .85rem;background:#f9fbfa;min-width:0}.trade-block>summary{cursor:pointer;padding:.72rem 0;color:var(--green);font-weight:700;overflow-wrap:anywhere}.trade-block>summary small{display:block;padding-left:1rem;font-size:.88rem;font-weight:400;color:var(--muted)}.trade-content{padding:0 0 .85rem;display:grid;gap:.55rem}.trade-content .empty{padding:.6rem .75rem;background:#eef4f0}.trade-content .month{max-width:17rem}.trade-table{width:100%;border-collapse:collapse;font-size:.94rem;margin:.2rem 0;overflow-wrap:anywhere}.trade-table th,.trade-table td{padding:.45rem .3rem;border-bottom:1px solid var(--border);text-align:left;vertical-align:top}.trade-table th:last-child,.trade-table td:last-child{text-align:right;white-space:nowrap}.sku{display:block;font-size:.85rem;color:var(--muted)}.debt-line{border-top:1px solid var(--border);padding:.5rem 0;overflow-wrap:anywhere}.debt-line p{font-size:.92rem}.debt-label{font-size:.85rem;font-weight:650}.late{color:#9c381c}.trade-summary{font-size:.93rem;color:var(--muted)}.outcome-line{display:block;font-size:.93rem;color:#31534e}.profile-section{margin:1rem 0}.trade-loading{padding:.5rem 0;color:var(--muted)}
</style>
</head>
<body>
<a href="#main" class="skip">\u0110\u1EBFn n\u1ED9i dung ch\xEDnh</a>
<header class="bar"><div class="frame">
  <a href="/login" class="brand" id="brandHome">IDS</a>
  <div class="brand-block"><span class="brandline">Qu\u1EA3n l\xFD b\xE1n h\xE0ng</span><span class="brandname" id="brandName">Kh\xF4ng gian Sale</span></div>
  <a class="portal-link" id="accountsLink" href="/accounts" hidden>T\xE0i kho\u1EA3n nh\xE2n s\u1EF1</a>
  <details class="session-menu">
    <summary>T\xE0i kho\u1EA3n</summary>
    <div class="session-panel">
      <strong id="sessionRole">Sale</strong>
      <span id="identity"></span>
      <a id="workLink" href="/director" hidden>B\xE1o c\xE1o \u0111i\u1EC1u h\xE0nh</a>
      <a id="navAdmin" href="/admin" hidden>Kh\xF4ng gian Sale Admin</a>
      <a id="mySpaceLink" href="/login">Kh\xF4ng gian c\u1EE7a t\xF4i</a>
      <button type="button" id="changePwdBtn" hidden>\u0110\u1ED5i m\u1EADt kh\u1EA9u</button>
      <form id="logoutForm" method="post" action="/api/auth/logout" target="_top"><button type="submit">\u0110\u0103ng xu\u1EA5t</button></form>
    </div>
  </details>
</div></header>
<main id="main" class="frame" tabindex="-1">
<div class="titlebar"><h1>Kh\xF4ng gian Sale</h1><div class="actions"><button type="button" id="new-point" disabled>\u0110\u1EC1 xu\u1EA5t m\u1EDF \u0111i\u1EC3m</button><button type="button" class="primary" id="new-care" disabled>Ghi ho\u1EA1t \u0111\u1ED9ng</button></div></div>
<section id="rep-scope" class="scope" hidden><label for="scope-rep">M\xE3 Sale \u0111ang thao t\xE1c</label><select id="scope-rep" aria-describedby="rep-explain"></select><p id="rep-explain">C\xE1c ho\u1EA1t \u0111\u1ED9ng v\xE0 \u0111\u1EC1 xu\u1EA5t t\u1EA1o t\u1EA1i \u0111\xE2y s\u1EBD \u0111\u01B0\u1EE3c ghi cho m\xE3 Sale \u0111ang ch\u1ECDn.</p><a id="backRootLink" href="/accounts">V\u1EC1 Admin Root</a></section>
<p id="notice" class="status" role="status">\u0110ang t\u1EA3i d\u1EEF li\u1EC7u c\u1EE7a b\u1EA1n\u2026</p><button id="reload" type="button" hidden>T\u1EA3i l\u1EA1i d\u1EEF li\u1EC7u</button>
<div id="workspace" hidden>
<div class="stats"><div class="stat"><span>Kh\xE1ch ph\u1EE5 tr\xE1ch</span><strong id="n-clients"></strong></div><div class="stat"><span>L\u01B0\u1EE3t gh\xE9 c\xF3 \u1EA3nh</span><strong id="n-visits"></strong></div><div class="stat"><span>Vi\u1EC7c c\u1EA7n theo d\xF5i</span><strong id="n-tasks"></strong></div></div>
<nav class="tabs" aria-label="N\u1ED9i dung Sale"><button type="button" data-tab="journal" aria-pressed="true">Nh\u1EADt k\xFD c\u1EE7a t\xF4i</button><button type="button" data-tab="customers" aria-pressed="false">Kh\xE1ch h\xE0ng</button><button type="button" data-tab="proposals" aria-pressed="false">\u0110\u1EC1 xu\u1EA5t m\u1EDF \u0111i\u1EC3m</button></nav>
<section class="panel" id="journal" aria-labelledby="journal-heading"><div class="section-head"><h2 id="journal-heading">Nh\u1EADt k\xFD c\u1EE7a t\xF4i</h2></div>
<div class="filters"><label class="grow">T\xECm trong nh\u1EADt k\xFD<input id="journal-query" type="search" placeholder="T\xEAn kh\xE1ch, m\xE3 kh\xE1ch, k\u1EBFt qu\u1EA3 ho\u1EB7c l\xFD do"></label><label>Hi\u1EC3n th\u1ECB<select id="journal-filter"><option value="all">T\u1EA5t c\u1EA3 ho\u1EA1t \u0111\u1ED9ng</option><option value="open">Vi\u1EC7c c\u1EA7n theo d\xF5i</option><option value="visit">L\u01B0\u1EE3t gh\xE9 c\xF3 \u1EA3nh</option><option>\u0110\xE3 mua</option><option>Ch\u01B0a mua</option></select></label></div><div id="journal-list" class="list"></div></section>
<section class="panel" id="customers" aria-labelledby="customers-heading" hidden><h2 id="customers-heading">Kh\xE1ch h\xE0ng ph\u1EE5 tr\xE1ch</h2><div class="filters"><label class="grow">Tra c\u1EE9u kh\xE1ch h\xE0ng<input id="customer-query" type="search" placeholder="Nh\u1EADp t\xEAn, m\xE3 kh\xE1ch ho\u1EB7c khu v\u1EF1c"></label><label>Ph\xE2n lo\u1EA1i mua h\xE0ng<select id="customer-status"><option value="">T\u1EA5t c\u1EA3</option><option>\u0110\xE3 mua</option><option>Ch\u01B0a mua</option><option>Ch\u01B0a ph\xE2n lo\u1EA1i</option></select></label></div><div id="customer-list" class="list"></div></section>
<section class="panel" id="proposals" aria-labelledby="proposals-heading" hidden><h2 id="proposals-heading">\u0110\u1EC1 xu\u1EA5t m\u1EDF \u0111i\u1EC3m c\u1EE7a t\xF4i</h2><div class="filters"><label>Tr\u1EA1ng th\xE1i<select id="proposal-filter"><option value="">T\u1EA5t c\u1EA3</option><option>Ch\u1EDD xem x\xE9t</option><option>\u0110\xE3 duy\u1EC7t</option><option>T\u1EEB ch\u1ED1i</option></select></label></div><div id="proposal-list" class="list"></div></section>
<div class="paging" id="pager" hidden><button id="prev" type="button">Tr\u01B0\u1EDBc</button><span id="range" role="status"></span><button id="next" type="button">Sau</button></div></div>
</main>
<dialog id="detail" aria-labelledby="detail-title"><div class="dialog-head row"><h2 id="detail-title">H\u1ED3 s\u01A1 kh\xE1ch h\xE0ng</h2><button type="button" data-close="detail">\u0110\xF3ng</button></div><div id="detail-body" class="dialog-body customer-detail"></div></dialog>
<dialog id="editor" aria-labelledby="editor-title"><div class="dialog-head row"><h2 id="editor-title"></h2><button type="button" data-close="editor">\u0110\xF3ng</button></div><div class="dialog-body"><form id="edit-form"><div class="grid" id="fields"></div><p id="form-error" role="alert" class="error"></p><div class="form-footer"><button type="button" data-close="editor">H\u1EE7y</button><button type="submit" class="primary" id="save">L\u01B0u</button></div></form></div></dialog>
<script>
'use strict';
(() => {
 if (document.documentElement.dataset.demo) return;
 const nativeFetch = window.fetch.bind(window);
 const p = new URLSearchParams(location.search);
 if (p.has('api')) {
  const v = (p.get('api') || '').trim().replace(/\\/$/, '');
  try { if (!v || v === 'reset') localStorage.removeItem('ids-crm-api-origin'); else if (/^https?:\\/\\//i.test(v)) localStorage.setItem('ids-crm-api-origin', v); } catch {}
 }
 let apiOrigin = '';
 try { apiOrigin = localStorage.getItem('ids-crm-api-origin') || ''; } catch {}
 window.idsApiUrl = path => (apiOrigin && path.startsWith('/')) ? apiOrigin + path : path;
 if (apiOrigin && apiOrigin !== location.origin) {
  window.fetch = (input, init = {}) => {
   const raw = typeof input === 'string' ? input : input.url;
   const u = new URL(raw, location.href);
   if (u.origin === location.origin && (u.pathname.startsWith('/api/') || u.pathname.startsWith('/templates/'))) {
    const headers = new Headers(init.headers || (input instanceof Request ? input.headers : undefined));
    try { const t = sessionStorage.getItem('ids-crm-auth-token'); if (t && !headers.has('Authorization')) headers.set('Authorization', 'Bearer ' + t); } catch {}
    return nativeFetch(apiOrigin + u.pathname + u.search, { ...init, headers, mode: 'cors' });
   }
   return nativeFetch(input, init);
  };
 }
})();
/* IDS_PROPOSAL_PHOTOS */
const $ = id => document.getElementById(id);
const mediaUrl = p => typeof window.demoMediaUrl === 'function' ? window.demoMediaUrl(p) : (typeof window.idsApiUrl === 'function' ? window.idsApiUrl(p) : p);
const cleanEmail = e => (e && !/@(example\\.invalid|ids\\.local)$/i.test(e)) ? e : '';
const escapeText = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const folded = text => String(text ?? '').normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').replace(/\u0111/gi,'d').toLowerCase().trim();
const includesQuery = (parts, query) => folded(parts.join(' ')).includes(folded(query));
const integerFormat = new Intl.NumberFormat('vi-VN');
const literFormat = new Intl.NumberFormat('vi-VN',{maximumFractionDigits:6});
const dateFormat = new Intl.DateTimeFormat('vi-VN',{timeZone:'Asia/Ho_Chi_Minh',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hour12:false});
function dateOnly(value) {
  if (!value) return 'Ch\u01B0a ghi';
  return /^\\d{4}-\\d{2}-\\d{2}$/.test(value) ? value.split('-').reverse().join('/') : value;
}
const quantity = (value,unit='') => value === null || value === undefined || value === '' ? 'Ch\u01B0a nh\u1EADp' : (unit===' L'?literFormat:integerFormat).format(value)+unit;
const empty = text => '<p class="empty">'+escapeText(text)+'</p>';
const fields = (pairs) => '<dl>'+pairs.map(([name,value])=>'<dt>'+escapeText(name)+'</dt><dd>'+escapeText(value)+'</dd>').join('')+'</dl>';
let session = null;
let selectedRep = '';
let latestLoad = 0;
let previewUrls = [];
let rows = [];
let customers = new Map();
let reasons = [];
const currentLoad = new WeakMap();
let tab = 'journal';
let page = 0;
let editing = null;
let busy = false;
let cameraStream = null;
let cameraTicket = 0;
let capture = null;
let captureUrl = '';
const perPage = 12;
function customerName(code) { return customers.get(String(code))?.[1] || code; }
function filteredKind(kind) { return rows.filter(row=>row.kind===kind); }
function byNewest(a,b) { return String(b.data.at).localeCompare(String(a.data.at)); }
function setNotice(message,bad=false) { $('notice').textContent=message; $('notice').classList.toggle('error',bad); }
function sessionEnded() {
  session=null;rows=[];reasons=[];customers.clear();
  $('workspace').hidden=true;$('rep-scope').hidden=true;$('new-care').disabled=true;$('new-point').disabled=true;$('identity').textContent='';
  for(const id of ['editor','detail']) if($(id).open) $(id).close();
  clearPreviews();$('journal-list').replaceChildren();$('customer-list').replaceChildren();$('proposal-list').replaceChildren();$('detail-body').replaceChildren();$('fields').replaceChildren();stopCamera();
}
async function request(path,options={}) {
  let response;
  try { response=await fetch(path,{...options,cache:'no-store',credentials:'same-origin'}); }
  catch { throw Error('Ch\u01B0a k\u1EBFt n\u1ED1i \u0111\u01B0\u1EE3c m\xE1y ch\u1EE7. Vui l\xF2ng th\u1EED l\u1EA1i.'); }
  if(response.status===401||(response.status===403&&path.startsWith('/api/state'))) {
    sessionEnded();
    if(!document.documentElement.dataset.demo)location.replace('/login');
    throw Error('Phi\xEAn l\xE0m vi\u1EC7c ho\u1EB7c quy\u1EC1n truy c\u1EADp \u0111\xE3 thay \u0111\u1ED5i.');
  }
  let result;
  try { result=await response.json(); } catch { throw Error('Kh\xF4ng \u0111\u1ECDc \u0111\u01B0\u1EE3c d\u1EEF li\u1EC7u. Vui l\xF2ng ki\u1EC3m tra t\xE0i kho\u1EA3n r\u1ED3i th\u1EED l\u1EA1i.'); }
  if(!response.ok) {const error=Error(result.error||'Kh\xF4ng th\u1EC3 th\u1EF1c hi\u1EC7n thao t\xE1c.');error.status=response.status;throw error;}
  return result;
}
async function load() {
  const ticket=++latestLoad;
  sessionEnded();
  $('reload').hidden=true;$('rep-scope').hidden=true;$('workspace').hidden=true;
  $('new-care').disabled=true;$('new-point').disabled=true;
  setNotice('\u0110ang t\u1EA3i kh\xF4ng gian Sale\u2026');
  try {
    const query=new URLSearchParams({workspace:'sale'});
    if(selectedRep)query.set('rep',selectedRep);
    const state=await request('/api/state?'+query);
    if(ticket!==latestLoad)return;
    if(!['sale','root'].includes(state.role)){
      sessionEnded();
      if(!document.documentElement.dataset.demo)location.replace('/login');
      return;
    }
    session={email:state.email,rep:state.rep,username:state.username,role:state.role,fullName:state.fullName,authSource:state.authSource||''};
    selectedRep=state.rep||'';
    customers=new Map(state.directory.map(row=>[String(row[0]),row]));
    rows=state.rows;
    const isRoot=session.role==='root';
    const isDemo=Boolean(document.documentElement.dataset.demo);
    $('sessionRole').textContent=isRoot?'Admin Root':'Sale';
    $('brandName').textContent=isRoot?'Kh\xF4ng gian Sale \xB7 Admin Root':'Kh\xF4ng gian Sale';
    if($('accountsLink'))$('accountsLink').hidden=!isRoot;
    if($('workLink'))$('workLink').hidden=!isRoot;
    if($('navAdmin'))$('navAdmin').hidden=!isRoot;
    if($('changePwdBtn'))$('changePwdBtn').hidden=isDemo||session.authSource!=='standalone';
    const logoutForm=$('logoutForm');
    if(logoutForm&&!isDemo){
      if(session.authSource==='chatgpt')logoutForm.action='/signout-with-chatgpt?return_to=%2Flogin';
      else{
        logoutForm.action='/api/auth/logout';
        logoutForm.onsubmit=()=>{try{sessionStorage.removeItem('ids-crm-auth-token')}catch{}};
      }
    }
    if(isRoot){
      $('scope-rep').replaceChildren(...(state.reps||[]).map(rep=>new Option(rep.code+(rep.name?' \xB7 '+rep.name:''),rep.code)));
      $('scope-rep').value=selectedRep;
      $('rep-scope').hidden=false;
      $('journal-heading').textContent='Nh\u1EADt k\xFD c\u1EE7a '+(selectedRep||'Sale');
      $('proposals-heading').textContent='\u0110\u1EC1 xu\u1EA5t m\u1EDF \u0111i\u1EC3m c\u1EE7a '+(selectedRep||'Sale');
      document.querySelector('[data-tab="journal"]').textContent='Nh\u1EADt k\xFD Sale';
    }
    $('identity').textContent=[session.fullName,session.username,session.role==='sale'&&session.rep?'M\xE3 Sale '+session.rep:'',cleanEmail(session.email)].filter(Boolean).join(' \xB7 ');
    $('workspace').hidden=false;$('new-care').disabled=!customers.size;$('new-point').disabled=!selectedRep;
    setNotice(selectedRep?'':'Ch\u01B0a c\xF3 m\xE3 Sale \u0111\u1EC3 ghi nh\u1EADn ho\u1EA1t \u0111\u1ED9ng.');render();
  } catch(error) {
    if(ticket!==latestLoad)return;
    sessionEnded();setNotice(error.message,true);$('reload').hidden=false;
  }
}
$('scope-rep').addEventListener('change',event=>{
  selectedRep=event.target.value;page=0;
  $('journal-query').value='';$('customer-query').value='';$('customer-status').value='';$('proposal-filter').value='';
  load();
});
function photoPath(row,id) {
  return mediaUrl('/api/proposals/'+encodeURIComponent(row.id)+'/photos/'+encodeURIComponent(id));
}
function proposalCard(row) {
  const d=row.data,photos=Array.isArray(d.photos)?d.photos:[];
  const review=d.review;
  const by=review?.by?escapeText(review.by):'';
  const at=review?.at&&Number.isFinite(Date.parse(review.at))?escapeText(dateFormat.format(new Date(review.at))):'';
  const gallery=photos.map((photo,i)=>{
    const src=photoPath(row,photo.id);
    return '<a class="photo" href="'+src+'" target="_blank" rel="noopener"><img src="'+src+'" loading="lazy" alt="Xem \u1EA3nh '+(i+1)+' c\u1EE7a '+escapeText(d.name)+'"></a>';
  }).join('');
  return '<article class="item"><div class="row"><h3>'+escapeText(d.name)+'</h3><span class="tag">'+escapeText(d.status)+'</span></div>'+
    '<small>'+escapeText([d.area,d.contact].filter(Boolean).join(' \xB7 '))+'</small><p class="line">'+escapeText(d.reason)+'</p>'+
    (gallery?'<div class="gallery">'+gallery+'</div>':'<small>Ch\u01B0a c\xF3 \u1EA3nh c\u1EE7a \u0111i\u1EC3m.</small>')+
    (review?'<p class="decision">'+[by,at].filter(Boolean).join(' \xB7 ')+(review.note?'<br>'+escapeText(review.note):'')+'</p>':'')+
    (d.status==='Ch\u1EDD xem x\xE9t'&&photos.length<6?'<button type="button" class="link" data-add-photo="'+escapeText(row.id)+'">B\u1ED5 sung \u1EA3nh</button>':'')+'</article>';
}
function careCard(row,withCustomer=true) {
  const data=row.data, time=new Date(data.at);
  const name=customerName(data.code);
  const client=withCustomer ? '<button class="link" type="button" data-customer="'+escapeText(data.code)+'">'+escapeText(name)+' \xB7 '+escapeText(data.code)+'</button>' : '';
  const pUrl=data.photo?mediaUrl('/api/photo/'+encodeURIComponent(row.id)):'';
  const photo=data.photo?'<a class="photo" href="'+pUrl+'" target="_blank" rel="noopener"><img loading="lazy" alt="M\u1EDF \u1EA3nh gh\xE9 th\u0103m t\u1EA1i '+escapeText(name)+'" src="'+pUrl+'"></a>':'';
  const followup=data.next?'<small>Vi\u1EC7c ti\u1EBFp theo \xB7 '+escapeText(data.next)+(data.due?' \xB7 H\u1EA1n '+escapeText(dateOnly(data.due)):'')+' \xB7 '+(data.done?'\u0110\xE3 xong':'\u0110ang theo d\xF5i')+'</small>':'';
  const outcome=data.buyStatus?'<p class="outcome-line"><b>'+escapeText(data.buyStatus)+'</b>'+(data.reasonLabel?' \xB7 '+escapeText(data.reasonLabel):'')+'</p>':'';
  return '<article class="item"><div class="row"><strong>'+escapeText(data.type)+'</strong><small>'+escapeText(Number.isNaN(time.valueOf())?'':dateFormat.format(time))+'</small></div>'+client+outcome+'<p class="line">'+escapeText(data.summary)+'</p>'+followup+photo+'</article>';
}
function customerOutcomes(sortedCare) {
  const outcomes=new Map();
  for(const {data} of sortedCare){
    if(data.buyStatus&&!outcomes.has(data.code))outcomes.set(data.code,data);
  }
  return outcomes;
}
function render() {
  if(!session)return;
  const care=filteredKind('care').sort(byNewest);
  const follow = row=>row.data.next&&!row.data.done;
  $('n-clients').textContent=customers.size;
  $('n-visits').textContent=care.filter(row=>row.data.type==='Gh\xE9 th\u0103m'&&row.data.photo).length;
  $('n-tasks').textContent=care.filter(follow).length;
  for(const button of document.querySelectorAll('[data-tab]')) {
    const active=button.dataset.tab===tab;
    button.setAttribute('aria-pressed',String(active));$(button.dataset.tab).hidden=!active;
  }
  let list,html,host,absent;
  if(tab==='journal') {
    const filter=$('journal-filter').value;
    list=care.filter(({data})=>includesQuery([data.code,customerName(data.code),data.summary,data.next,data.type,data.buyStatus,data.reasonLabel],$('journal-query').value))
      .filter(row=>filter==='open'?follow(row):filter==='visit'?row.data.type==='Gh\xE9 th\u0103m'&&row.data.photo:filter==='all'||row.data.buyStatus===filter);
    host='journal-list';html=row=>careCard(row);absent='Ch\u01B0a c\xF3 ho\u1EA1t \u0111\u1ED9ng ph\xF9 h\u1EE3p trong nh\u1EADt k\xFD c\u1EE7a b\u1EA1n.';
  } else if(tab==='customers') {
    const outcomes=customerOutcomes(care);
    const classification=row=>outcomes.get(String(row[0]))?.buyStatus||row[10]||'Ch\u01B0a ph\xE2n lo\u1EA1i';
    list=[...customers.values()].filter(row=>includesQuery([row[0],row[1],row[4]],$('customer-query').value)&&(!$('customer-status').value||classification(row)===$('customer-status').value));
    host='customer-list';absent=customers.size?'Ch\u01B0a t\xECm th\u1EA5y kh\xE1ch ph\xF9 h\u1EE3p.':'B\u1EA1n ch\u01B0a \u0111\u01B0\u1EE3c ph\xE2n c\xF4ng kh\xE1ch h\xE0ng. Li\xEAn h\u1EC7 Sale Admin \u0111\u1EC3 ki\u1EC3m tra m\xE3 Sale.';
    html=row=>'<article class="item row"><div><button class="link" type="button" data-customer="'+escapeText(row[0])+'">'+escapeText(row[1])+'</button><small>'+escapeText(row[0])+(row[4]?' \xB7 '+escapeText(row[4]):'')+'</small></div><span class="tag">'+escapeText(classification(row))+'</span></article>';
  } else {
    list=filteredKind('proposal').filter(row=>!$('proposal-filter').value||row.data.status===$('proposal-filter').value);
    host='proposal-list';absent='Ch\u01B0a c\xF3 \u0111\u1EC1 xu\u1EA5t ph\xF9 h\u1EE3p.';
    html=proposalCard;
  }
  page=Math.min(page,Math.max(0,Math.ceil(list.length/perPage)-1));
  const start=page*perPage;
  $(host).innerHTML=list.length?list.slice(start,start+perPage).map(html).join(''):empty(absent);
  $('pager').hidden=list.length<=perPage;$('prev').disabled=!page;$('next').disabled=start+perPage>=list.length;
  $('range').textContent=(list.length?start+1:0)+'\u2013'+Math.min(start+perPage,list.length)+' / '+list.length;
}
function detail(code) {
  const row=customers.get(code);if(!row)return;
  const entries=filteredKind('care').filter(r=>String(r.data.code)===code).sort(byNewest);
  $('detail-title').textContent=row[1];
  $('detail-body').innerHTML='<small>'+escapeText(code)+' \xB7 '+escapeText(session.rep)+'</small><h3>H\u1ED3 s\u01A1 CRM</h3>'+
    fields([['Khu v\u1EF1c',row[4]||'Ch\u01B0a ghi'],['Lo\u1EA1i h\xECnh',row[3]||'Ch\u01B0a ghi'],['Ph\xE2n lo\u1EA1i trong h\u1ED3 s\u01A1 CRM',row[10]||'Ch\u01B0a ph\xE2n lo\u1EA1i'],['Li\xEAn h\u1EC7 g\u1EA7n nh\u1EA5t trong h\u1ED3 s\u01A1',dateOnly(row[6])],['L\u01B0\u1EE3t li\xEAn h\u1EC7 trong h\u1ED3 s\u01A1',quantity(row[7])],['Ph\u1EA3n h\u1ED3i \u0111\xE3 ghi',row[11]||'Ch\u01B0a ghi'],['Ch\u1EC9 ti\xEAu trong h\u1ED3 s\u01A1',quantity(row[8],' L')],['Th\u1EF1c \u0111\u1EA1t trong h\u1ED3 s\u01A1',quantity(row[9],' L')]])+
    '<div id="detail-trade" class="trade profile-section"></div>'+
    '<div class="row"><h3>Nh\u1EADt k\xFD tr\xEAn website</h3><button type="button" class="primary" data-record="'+escapeText(code)+'">Ghi ho\u1EA1t \u0111\u1ED9ng</button></div><div class="list">'+(entries.length?entries.map(r=>careCard(r,false)).join(''):empty('Ch\u01B0a c\xF3 ho\u1EA1t \u0111\u1ED9ng trong nh\u1EADt k\xFD c\u1EE7a kh\xE1ch n\xE0y.'))+'</div>';
  $('detail').showModal();
  loadCommerce('detail-trade',code);
}
function monthText(value) {return /^\\d{4}-\\d{2}$/.test(value)?value.slice(5)+'/'+value.slice(0,4):value;}
function tradeData(host,data) {
  const months=[...(data.months||[])].sort((a,b)=>b.month.localeCompare(a.month));
  const debts=data.debts||[];
  const latest=data.lastImportedDate||data.lastPurchaseDate;
  const previous=data.latestOutcome;
  let previousText='';
  if(previous){
    const date=new Date(previous.at);
    previousText='<p class="trade-summary">K\u1EBFt qu\u1EA3 l\u1EA7n ch\u0103m s\xF3c g\u1EA7n nh\u1EA5t'+
      (Number.isFinite(date.valueOf())?' ('+escapeText(dateFormat.format(date))+')':'')+
      ' \xB7 <strong>'+escapeText(previous.buyStatus)+'</strong>'+(previous.reasonLabel?' \xB7 '+escapeText(previous.reasonLabel):'')+'</p>';
  }
  const tradeLabel=data.lastImportedDate?'Ng\xE0y mua g\u1EA7n nh\u1EA5t theo giao d\u1ECBch':'Ng\xE0y mua theo h\u1ED3 s\u01A1 CRM';
  const purchaseHint=latest?tradeLabel+' \xB7 '+dateOnly(latest):'Ch\u01B0a ghi nh\u1EADn ng\xE0y mua';
  const visibleHistory=host.id==='detail-trade'||$('edit-form').elements.buyStatus?.value==='\u0110\xE3 mua';
  const dateInfo=data.lastImportedDate&&data.lastPurchaseDate&&data.lastImportedDate!==data.lastPurchaseDate?
    '<small>Ng\xE0y mua trong h\u1ED3 s\u01A1 CRM \xB7 '+escapeText(dateOnly(data.lastPurchaseDate))+'</small>':'';
  const purchaseBody=dateInfo+(months.length?
    '<label class="month">Th\xE1ng c\xF3 giao d\u1ECBch<select data-month>'+months.map(m=>'<option value="'+escapeText(m.month)+'">'+escapeText(monthText(m.month))+'</option>').join('')+'</select></label><div data-products></div>':
    empty('Ch\u01B0a c\xF3 giao d\u1ECBch Excel \u0111\u1EC3 th\u1ED1ng k\xEA s\u1EA3n l\u01B0\u1EE3ng theo th\xE1ng v\xE0 s\u1EA3n ph\u1EA9m.'));
  const debtSummary=debts.length?'C\xF2n ph\u1EA3i thu '+quantity(data.totalOutstanding,' \u20AB')+' \xB7 Qu\xE1 h\u1EA1n '+quantity(data.overdueOutstanding,' \u20AB'):'Ch\u01B0a c\xF3 d\u1EEF li\u1EC7u c\xF4ng n\u1EE3';
  const debtBody=debts.length?'<small>T\xECnh tr\u1EA1ng t\xEDnh \u0111\u1EBFn '+escapeText(dateOnly(data.asOf))+'</small>'+debts.map(d=>{
    const overdue=d.status==='Qu\xE1 h\u1EA1n';
    return '<article class="debt-line"><div class="row"><strong>'+escapeText(d.invoice)+'</strong><span class="debt-label'+(overdue?' late':'')+'">'+escapeText(overdue?'Qu\xE1 h\u1EA1n '+d.daysOverdue+' ng\xE0y':d.status)+'</span></div><p>C\xF2n ph\u1EA3i thu <b>'+escapeText(quantity(d.outstanding,' \u20AB'))+'</b> \xB7 H\u1EA1n thanh to\xE1n '+escapeText(dateOnly(d.dueDate))+'</p>'+(d.note?'<p class="line">Ghi ch\xFA \xB7 '+escapeText(d.note)+'</p>':'')+'</article>';
  }).join(''):empty('Sale Admin ch\u01B0a c\u1EADp nh\u1EADt c\xF4ng n\u1EE3 cho kh\xE1ch h\xE0ng n\xE0y.');
  host.innerHTML=previousText+
    '<details class="trade-block" data-history'+(visibleHistory?' open':'')+'><summary>L\u1ECBch s\u1EED mua h\xE0ng<small>'+escapeText(purchaseHint)+'</small></summary><div class="trade-content">'+purchaseBody+'</div></details>'+
    '<details class="trade-block"><summary>C\xF4ng n\u1EE3 theo ch\u1EE9ng t\u1EEB<small>'+escapeText(debtSummary)+'</small></summary><div class="trade-content">'+debtBody+'</div></details>';
  const select=host.querySelector('[data-month]');
  if(select){
    const update=()=>{
      const month=months.find(row=>row.month===select.value);
      if(!month)return;
      const products=month.products||[];
      const hasParts=products.some(p=>(p.parts||0)>0);
      host.querySelector('[data-products]').innerHTML='<p>T\u1ED5ng s\u1EA3n l\u01B0\u1EE3ng th\xE1ng '+escapeText(monthText(month.month))+' \xB7 <strong>'+escapeText(quantity(month.liters,' L'))+'</strong>'+(month.parts?' \xB7 <strong>'+escapeText(quantity(month.parts,' chi\u1EBFc ph\u1EE5 t\xF9ng'))+'</strong>':'')+'</p>'+
        '<table class="trade-table"><thead><tr><th scope="col">S\u1EA3n ph\u1EA9m / SKU</th>'+(hasParts?'<th scope="col">Ph\u1EE5 t\xF9ng</th>':'')+'<th scope="col">S\u1ED1 l\xEDt</th></tr></thead><tbody>'+products.map(p=>'<tr><td>'+escapeText(p.product||p.sku)+(p.product&&p.sku?'<span class="sku">'+escapeText(p.sku)+'</span>':'')+'</td>'+(hasParts?'<td>'+escapeText(quantity(p.parts||0,' chi\u1EBFc'))+'</td>':'')+'<td>'+escapeText(quantity(p.liters,' L'))+'</td></tr>').join('')+'</tbody></table>';
    };
    select.onchange=update;update();
  }
}
async function loadCommerce(targetId,code) {
  const host=$(targetId);
  if(!host)return;
  const ticket=Symbol();
  currentLoad.set(host,ticket);
  host.dataset.code=code;
  host.hidden=!code;
  host.replaceChildren();
  if(!session||!customers.has(code))return;
  const scope=session;
  const query=scope.role==='root'?'?'+new URLSearchParams({workspace:'sale',rep:scope.rep}):'';
  const matches=()=>host.isConnected&&currentLoad.get(host)===ticket&&session===scope;
  host.innerHTML='<p class="trade-loading" role="status">\u0110ang t\u1EA3i l\u1ECBch s\u1EED mua v\xE0 c\xF4ng n\u1EE3\u2026</p>';
  try{
    const result=await request('/api/commerce/customer/'+encodeURIComponent(code)+query);
    if(matches())tradeData(host,result);
  }catch(error){
    if(!matches())return;
    host.innerHTML='<p class="error" role="alert">'+escapeText(error.message)+'</p><button type="button" class="link">T\u1EA3i l\u1EA1i th\xF4ng tin kh\xE1ch h\xE0ng</button>';
    host.querySelector('button').onclick=()=>loadCommerce(targetId,code);
  }
}
async function loadReasons(form) {
  const select=form.elements.reasonId, message=$('reason-message'), button=$('reload-reasons');
  if(!select||!message||!button)return;
  const ticket=Symbol();
  currentLoad.set(select,ticket);
  const scope=session,selected=select.value;
  const applicable=()=>select.isConnected&&currentLoad.get(select)===ticket&&session===scope&&form.elements.buyStatus.value==='Ch\u01B0a mua';
  reasons=[];
  select.replaceChildren(new Option('Ch\u1ECDn l\xFD do ch\u01B0a mua',''));
  select.disabled=true;button.disabled=true;message.textContent='\u0110ang t\u1EA3i danh m\u1EE5c l\xFD do\u2026';
  try{
    const result=await request('/api/commerce/reasons');
    if(!applicable())return;
    reasons=result.reasons.filter(r=>r.active);
    select.append(...reasons.map(r=>new Option(r.label,r.id)));
    if(reasons.some(r=>r.id===selected))select.value=selected;
    message.textContent=reasons.length?'Ch\u1ECDn m\u1ED9t l\xFD do do Sale Admin cung c\u1EA5p.':'Sale Admin ch\u01B0a c\xF3 l\xFD do n\xE0o \u0111ang s\u1EED d\u1EE5ng. Nh\u1EDD Sale Admin th\xEAm l\xFD do, sau \u0111\xF3 b\u1EA5m \u201CT\u1EA3i l\u1EA1i danh m\u1EE5c l\xFD do\u201D.';
    if(!reasons.length)select.replaceChildren(new Option('Ch\u01B0a c\xF3 l\xFD do \u0111\u1EC3 ch\u1ECDn',''));
  }catch(error){
    if(applicable()){reasons=[];message.textContent=error.message;}
  }finally{
    if(applicable()){select.disabled=!reasons.length;button.disabled=false;}
  }
}
function bindContact(form) {
  function changeOutcome(){
    setFormError('');
    const status=form.elements.buyStatus.value;
    const needsReason=status==='Ch\u01B0a mua';
    $('reason-field').hidden=!needsReason;
    form.elements.reasonId.required=needsReason;
    form.elements.reasonId.disabled=!needsReason;
    if(needsReason)loadReasons(form);
    else form.elements.reasonId.value='';
    if(status==='\u0110\xE3 mua'){
      const details=$('editor-trade')?.querySelector('[data-history]');
      if(details)details.open=true;
    }
  }
  form.querySelectorAll('[name="buyStatus"]').forEach(input=>input.addEventListener('change',changeOutcome));
  form.elements.code.onchange=()=>{
    form.querySelectorAll('[name="buyStatus"]').forEach(input=>{input.checked=false;});
    changeOutcome();
    loadCommerce('editor-trade',form.elements.code.value);
  };
  $('reload-reasons').onclick=()=>loadReasons(form);
  loadCommerce('editor-trade',form.elements.code.value);
}
function clearPhoto() {
  capture=null;
  if(captureUrl) URL.revokeObjectURL(captureUrl);
  captureUrl='';
}
function stopCamera() {
  cameraTicket++;
  if(cameraStream)cameraStream.getTracks().forEach(track=>track.stop());
  cameraStream=null;
  if($('camera-video')){$('camera-video').srcObject=null;$('camera-video').hidden=true;$('snap').hidden=true;}
}
function clearCamera() {stopCamera();clearPhoto();if($('camera-still')){$('camera-still').hidden=true;$('camera-still').removeAttribute('src');$('start-camera').textContent='M\u1EDF camera';}}
function setFormError(message) {$('form-error').textContent=message;}
async function openCamera() {
  stopCamera();
  const ticket=cameraTicket,button=$('start-camera');
  button.disabled=true;setFormError('');
  try {
    if(!navigator.mediaDevices?.getUserMedia)throw Error('camera unavailable');
    const stream=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:{ideal:'environment'},width:{ideal:1280}}});
    if(ticket!==cameraTicket){stream.getTracks().forEach(track=>track.stop());return;}
    clearPhoto();$('camera-still').hidden=true;
    cameraStream=stream;
    const video=$('camera-video');video.srcObject=stream;video.hidden=false;await video.play();
    if(ticket===cameraTicket)$('snap').hidden=false;
  } catch {
    if(ticket===cameraTicket){stopCamera();setFormError('Ch\u01B0a m\u1EDF \u0111\u01B0\u1EE3c camera. Cho ph\xE9p tr\xECnh duy\u1EC7t d\xF9ng camera v\xE0 th\u1EED l\u1EA1i.');}
  } finally {button.disabled=false;}
}
async function takePhoto() {
  const video=$('camera-video');
  if(!video?.videoWidth){setFormError('Camera \u0111ang kh\u1EDFi \u0111\u1ED9ng. Vui l\xF2ng th\u1EED l\u1EA1i.');return;}
  const ticket=cameraTicket,canvas=document.createElement('canvas');
  const scale=Math.min(1,1280/video.videoWidth,1280/video.videoHeight);
  canvas.width=Math.round(video.videoWidth*scale);canvas.height=Math.round(video.videoHeight*scale);
  canvas.getContext('2d').drawImage(video,0,0,canvas.width,canvas.height);
  const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',.8));
  if(ticket!==cameraTicket)return;
  if(!blob||blob.size>2000000){setFormError('\u1EA2nh ch\u01B0a h\u1EE3p l\u1EC7. Vui l\xF2ng ch\u1EE5p l\u1EA1i.');return;}
  stopCamera();clearPhoto();capture=blob;captureUrl=URL.createObjectURL(blob);
  $('camera-still').src=captureUrl;$('camera-still').hidden=false;$('start-camera').textContent='Ch\u1EE5p l\u1EA1i';setFormError('');
}
function clearPreviews() {
  previewUrls.forEach(url=>URL.revokeObjectURL(url));previewUrls=[];
}
function imageInput(limit,required=false) {
  return '<div class="wide"><label for="point-images">H\xECnh \u1EA3nh \u0111i\u1EC3m b\xE1n'+(required?'':' (n\u1EBFu c\xF3)')+'</label>'+
    '<input id="point-images" type="file" accept="image/jpeg,image/png,image/webp" multiple'+(required?' required':'')+' aria-describedby="photo-hint">'+
    '<small id="photo-hint">Ch\u1ECDn t\u1ED1i \u0111a '+limit+' \u1EA3nh JPG, PNG ho\u1EB7c WebP. \u1EA2nh l\u1EDBn s\u1EBD \u0111\u01B0\u1EE3c thu nh\u1ECF tr\u01B0\u1EDBc khi g\u1EEDi.</small>'+
    '<div id="image-previews" class="gallery" aria-live="polite"></div></div>';
}
function bindImages(limit) {
  const input=$('point-images');if(!input)return;
  input.onchange=()=>{
    clearPreviews();$('image-previews').replaceChildren();setFormError('');
    const files=Array.from(input.files);
    let message='';
    if(files.length>limit)message='Ch\u1EC9 c\xF3 th\u1EC3 th\xEAm t\u1ED1i \u0111a '+limit+' \u1EA3nh v\xE0o \u0111\u1EC1 xu\u1EA5t n\xE0y.';
    else if(files.some(f=>!['image/jpeg','image/png','image/webp'].includes(f.type)))message='Vui l\xF2ng ch\u1ECDn \u1EA3nh JPG, PNG ho\u1EB7c WebP.';
    input.setCustomValidity(message);
    if(message){setFormError(message);return;}
    for(const file of files) {
      const url=URL.createObjectURL(file),img=document.createElement('img');
      previewUrls.push(url);img.src=url;img.alt=file.name;$('image-previews').append(img);
    }
  };
}
function openPasswordDialog() {
  if(!session||busy)return;
  if($('detail').open)$('detail').close();
  editing={kind:'password'};
  $('editor-title').textContent='\u0110\u1ED5i m\u1EADt kh\u1EA9u \u0111\u0103ng nh\u1EADp';
  $('fields').innerHTML='<label class="wide">M\u1EADt kh\u1EA9u hi\u1EC7n t\u1EA1i<input name="currentPassword" type="password" required minlength="1" maxlength="128" autocomplete="current-password"></label>'+
    '<label class="wide">M\u1EADt kh\u1EA9u m\u1EDBi (\xEDt nh\u1EA5t 8 k\xFD t\u1EF1)<input name="newPassword" type="password" required minlength="8" maxlength="128" autocomplete="new-password"></label>'+
    '<label class="wide">Nh\u1EADp l\u1EA1i m\u1EADt kh\u1EA9u m\u1EDBi<input name="confirmPassword" type="password" required minlength="8" maxlength="128" autocomplete="new-password"></label>';
  setFormError('');$('save').textContent='C\u1EADp nh\u1EADt m\u1EADt kh\u1EA9u';
  $('editor').showModal();
}
function openAppend(id) {
  const row=rows.find(row=>row.kind==='proposal'&&row.id===id);
  if(busy||!row||row.data.status!=='Ch\u1EDD xem x\xE9t')return;
  const limit=6-(row.data.photos?.length||0);if(limit<=0)return;
  editing={kind:'append',id,version:row.version,remaining:limit};
  $('editor-title').textContent='B\u1ED5 sung \u1EA3nh \xB7 '+row.data.name;
  $('fields').innerHTML=imageInput(limit,true);setFormError('');$('save').textContent='L\u01B0u \u1EA3nh';
  bindImages(limit);$('editor').showModal();
}
function openEditor(kind,code='') {
  if(!session||busy)return;
  if(kind==='care'&&!customers.size)return;
  if($('detail').open)$('detail').close();
  clearCamera();
  editing={kind,id:crypto.randomUUID()};
  $('editor-title').textContent=(kind==='care'?'Ghi ho\u1EA1t \u0111\u1ED9ng ch\u0103m s\xF3c':'\u0110\u1EC1 xu\u1EA5t m\u1EDF \u0111i\u1EC3m m\u1EDBi')+(session.role==='root'?' \xB7 '+session.rep:'');
  let markup;
  if(kind==='care') {
    const options=[...customers.values()].map(row=>'<option value="'+escapeText(row[0])+'">'+escapeText(row[1])+' \xB7 '+escapeText(row[0])+'</option>').join('');
    markup='<label class="wide">Kh\xE1ch h\xE0ng ph\u1EE5 tr\xE1ch<select name="code" required><option value="">Ch\u1ECDn kh\xE1ch h\xE0ng</option>'+options+'</select></label>'+
      '<label>Lo\u1EA1i ho\u1EA1t \u0111\u1ED9ng<select name="type"><option>G\u1ECDi \u0111i\u1EC7n</option><option>Zalo / email</option><option>Gh\xE9 th\u0103m</option><option>Kh\xE1c</option></select></label>'+
      '<label>Th\u1EDDi \u0111i\u1EC3m (gi\u1EDD Vi\u1EC7t Nam)<input name="at" type="datetime-local" required></label>'+
      '<div class="wide camera" id="camera" hidden><h3>\u1EA2nh gh\xE9 th\u0103m t\u1EA1i \u0111i\u1EC3m</h3><p>Ch\u1EE5p \u1EA3nh t\u1EA1i \u0111i\u1EC3m tr\u01B0\u1EDBc khi l\u01B0u l\u01B0\u1EE3t gh\xE9.</p><video id="camera-video" playsinline autoplay muted hidden></video><img alt="\u1EA2nh v\u1EEBa ch\u1EE5p t\u1EA1i \u0111i\u1EC3m" id="camera-still" hidden><button type="button" id="start-camera">M\u1EDF camera</button> <button type="button" id="snap" hidden>Ch\u1EE5p \u1EA3nh</button></div>'+
      '<fieldset class="buy-outcome wide"><legend>K\u1EBFt qu\u1EA3 mua h\xE0ng c\u1EE7a l\u1EA7n ch\u0103m s\xF3c n\xE0y</legend><div class="outcome-choices"><label><input type="radio" name="buyStatus" value="\u0110\xE3 mua" required>\u0110\xE3 mua</label><label><input type="radio" name="buyStatus" value="Ch\u01B0a mua" required>Ch\u01B0a mua</label></div>'+
      '<div id="reason-field" class="reason-field" hidden><label>L\xFD do ch\u01B0a mua<select name="reasonId" disabled aria-describedby="reason-message"><option value="">Ch\u1ECDn l\xFD do ch\u01B0a mua</option></select></label><small id="reason-message" role="status"></small><button type="button" id="reload-reasons" class="link">T\u1EA3i l\u1EA1i danh m\u1EE5c l\xFD do</button></div></fieldset>'+
      '<div id="editor-trade" class="wide trade" hidden></div>'+
      '<label class="wide">N\u1ED9i dung trao \u0111\u1ED5i v\xE0 k\u1EBFt qu\u1EA3<textarea name="summary" required maxlength="3000"></textarea></label>'+
      '<label>Vi\u1EC7c ti\u1EBFp theo<input name="next" maxlength="180"></label><label>H\u1EA1n theo d\xF5i<input name="due" type="date"></label>'+
      '<label class="wide">Ti\u1EBFn \u0111\u1ED9 vi\u1EC7c ti\u1EBFp theo<select name="done"><option value="false">\u0110ang theo d\xF5i</option><option value="true">\u0110\xE3 xong</option></select></label>';
  } else {
    markup='<label class="wide">T\xEAn \u0111i\u1EC3m \u0111\u1EC1 xu\u1EA5t<input name="name" maxlength="180" required></label>'+
      '<label class="wide">\u0110\u1ECBa ch\u1EC9 ho\u1EB7c khu v\u1EF1c<input name="area" maxlength="180" required></label>'+
      '<label class="wide">Ng\u01B0\u1EDDi ho\u1EB7c s\u1ED1 li\xEAn h\u1EC7<input name="contact" maxlength="180"></label>'+
      '<label class="wide">L\xFD do \u0111\u1EC1 xu\u1EA5t v\xE0 nhu c\u1EA7u c\u1EE7a \u0111i\u1EC3m<textarea name="reason" required maxlength="3000"></textarea></label>'+imageInput(6);
  }
  $('fields').innerHTML=markup;setFormError('');$('save').textContent=kind==='care'?'L\u01B0u ho\u1EA1t \u0111\u1ED9ng':'G\u1EEDi \u0111\u1EC1 xu\u1EA5t';
  const form=$('edit-form');form.reset();
  if(kind==='proposal')bindImages(6);
  if(kind==='care') {
    form.elements.code.value=code;
    bindContact(form);
    form.elements.at.value=new Date(Date.now()+7*3600_000).toISOString().slice(0,16);
    form.elements.type.onchange=()=>{
      clearCamera();setFormError('');
      const visit=form.elements.type.value==='Gh\xE9 th\u0103m';
      $('camera').hidden=!visit;
      form.elements.at.readOnly=visit;
      if(visit)form.elements.at.value=new Date(Date.now()+7*3600_000).toISOString().slice(0,16);
    };
    $('start-camera').onclick=openCamera;$('snap').onclick=takePhoto;
  }
  $('editor').showModal();
}
$('edit-form').onsubmit=async event=>{
  event.preventDefault();if(!session||!editing||busy)return;
  const form=event.currentTarget;
  if(editing.kind==='password'){
    const cp=form.elements.currentPassword.value, np=form.elements.newPassword.value, cf=form.elements.confirmPassword.value;
    if(np!==cf){setFormError('M\u1EADt kh\u1EA9u nh\u1EADp l\u1EA1i ch\u01B0a kh\u1EDBp.');return;}
    busy=true;$('save').disabled=true;setFormError('');
    try{
      const res=await request('/api/auth/password',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({currentPassword:cp,newPassword:np})});
      if(res.token){try{sessionStorage.setItem('ids-crm-auth-token',res.token)}catch{}}
      $('editor').close();setNotice('\u0110\xE3 c\u1EADp nh\u1EADt m\u1EADt kh\u1EA9u \u0111\u0103ng nh\u1EADp.');
    }catch(err){setFormError(err.message);}
    finally{busy=false;$('save').disabled=false;}
    return;
  }
  const data=Object.fromEntries(new FormData(form));
  for(const key of Object.keys(data))data[key]=data[key].trim();
  data.rep=session.rep;
  if(editing.kind==='care'){
    if(!customers.has(data.code)){setFormError('Ch\u1ECDn kh\xE1ch thu\u1ED9c danh m\u1EE5c ph\u1EE5 tr\xE1ch.');return;}
    if(!['\u0110\xE3 mua','Ch\u01B0a mua'].includes(data.buyStatus)){setFormError('Ch\u1ECDn k\u1EBFt qu\u1EA3 mua h\xE0ng c\u1EE7a l\u1EA7n ch\u0103m s\xF3c n\xE0y.');return;}
    if(data.buyStatus==='Ch\u01B0a mua'&&!reasons.some(reason=>reason.id===data.reasonId)){setFormError('Ch\u1ECDn m\u1ED9t l\xFD do \u0111ang s\u1EED d\u1EE5ng. N\u1EBFu danh m\u1EE5c \u0111\xE3 thay \u0111\u1ED5i, h\xE3y t\u1EA3i l\u1EA1i danh m\u1EE5c l\xFD do.');return;}
    if(data.buyStatus==='\u0110\xE3 mua')data.reasonId='';
    if(!data.summary){setFormError('Nh\u1EADp k\u1EBFt qu\u1EA3 trao \u0111\u1ED5i.');return;}
    if(data.due&&!data.next){setFormError('Nh\u1EADp vi\u1EC7c ti\u1EBFp theo cho h\u1EA1n theo d\xF5i \u0111\xE3 ch\u1ECDn.');return;}
    if(data.type==='Gh\xE9 th\u0103m'&&!capture){setFormError('Ch\u1EE5p \u1EA3nh t\u1EA1i \u0111i\u1EC3m tr\u01B0\u1EDBc khi l\u01B0u l\u01B0\u1EE3t gh\xE9.');return;}
    const at=data.type==='Gh\xE9 th\u0103m'?new Date():new Date(data.at+':00+07:00');
    if(!Number.isFinite(at.valueOf())||at.valueOf()>Date.now()+300_000){setFormError('Ki\u1EC3m tra l\u1EA1i th\u1EDDi \u0111i\u1EC3m th\u1EF1c hi\u1EC7n ho\u1EA1t \u0111\u1ED9ng.');return;}
    data.done=!!data.next&&data.done==='true';data.at=at.toISOString();
  } else if(editing.kind==='proposal') {
    if(!data.name||!data.area||!data.reason){setFormError('Nh\u1EADp t\xEAn \u0111i\u1EC3m, \u0111\u1ECBa ch\u1EC9 ho\u1EB7c khu v\u1EF1c v\xE0 l\xFD do \u0111\u1EC1 xu\u1EA5t.');return;}
    data.status='Ch\u1EDD xem x\xE9t';
  }
  const action=editing;
  const record={kind:action.kind,id:action.id,version:0,create:true,data};
  const append=action.kind==='append';
  const files=Array.from($('point-images')?.files||[]);
  busy=true;$('save').disabled=true;setFormError('');
  const buttonText=$('save').textContent;
  $('save').textContent=files.length?'\u0110ang g\u1EEDi \u1EA3nh\u2026':'\u0110ang l\u01B0u\u2026';
  try {
    let path='/api/save';
    if(session.role==='root')path+='?'+new URLSearchParams({workspace:'sale',rep:session.rep});
    let options={method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(record)};
    if(append||files.length||data.type==='Gh\xE9 th\u0103m'){
      const formData=new FormData();
      if(append){path='/api/proposals/'+encodeURIComponent(action.id)+'/photos';formData.set('version',String(action.version));}
      else formData.set('record',JSON.stringify(record));
      if(data.type==='Gh\xE9 th\u0103m')formData.set('photo',capture,'ghe-tham.jpg');
      if(files.length){
        const images=await window.IDSProposalPhotos.prepare(files,action.remaining??6);
        for(const image of images)formData.append('photo',image);
      }
      options={method:'POST',body:formData};
    }
    const result=await request(path,options);
    rows=rows.filter(row=>row.kind!==result.row.kind||row.id!==result.row.id);rows.unshift(result.row);
    tab=action.kind==='care'?'journal':'proposals';page=0;
    $('journal-query').value='';$('journal-filter').value='all';$('proposal-filter').value='';
    $('editor').close();render();setNotice(append?'\u0110\xE3 b\u1ED5 sung \u1EA3nh v\xE0o \u0111\u1EC1 xu\u1EA5t.':action.kind==='care'?'\u0110\xE3 l\u01B0u ho\u1EA1t \u0111\u1ED9ng v\xE0o nh\u1EADt k\xFD.':'\u0110\xE3 g\u1EEDi \u0111\u1EC1 xu\u1EA5t t\u1EDBi Gi\xE1m s\xE1t v\xE0 Gi\xE1m \u0111\u1ED1c \u0111\u1EC3 x\xE9t duy\u1EC7t.');
  } catch(error){setFormError(error.message);$('reload').hidden=false;}
  finally{busy=false;$('save').disabled=false;$('save').textContent=buttonText;}

};
document.addEventListener('click',event=>{
  const target=event.target.closest('button');if(!target)return;
  if(target.id==='changePwdBtn'){openPasswordDialog();return;}
  if(target.dataset.close){if(!busy)$(target.dataset.close).close();return;}
  if(target.dataset.tab){tab=target.dataset.tab;page=0;render();return;}
  if(target.dataset.addPhoto)openAppend(target.dataset.addPhoto);
  if(target.dataset.customer)detail(target.dataset.customer);
  if(target.dataset.record)openEditor('care',target.dataset.record);
});
$('editor').onclose=()=>{clearCamera();clearPreviews();editing=null;};
$('editor').addEventListener('cancel',event=>{if(busy)event.preventDefault();});
$('new-care').onclick=()=>openEditor('care');$('new-point').onclick=()=>openEditor('proposal');
$('reload').onclick=load;
$('prev').onclick=()=>{page=Math.max(0,page-1);render();};$('next').onclick=()=>{page++;render();};
for(const id of ['customer-query','customer-status','journal-query','journal-filter','proposal-filter'])$(id).addEventListener('input',()=>{page=0;render();});
window.addEventListener('pagehide',clearCamera);
window.addEventListener('pageshow',event=>{if(event.persisted){sessionEnded();load();}});
load();
<\/script>
</body></html>
`;function ut(t,e=0){return new Date(Date.UTC(+t.slice(0,4),+t.slice(5,7)-1+e,1)).toISOString().slice(0,10)}function Ae(t,e){return new Date(Date.parse(t+"T00:00:00Z")+e*864e5).toISOString().slice(0,10)}async function Wt(t,e,n){if(await t.prepare("SELECT 1 FROM crm_records WHERE kind='customer' LIMIT 1").first())throw new F(409,"H\u1EC7 th\u1ED1ng \u0111\xE3 c\xF3 danh m\u1EE5c kh\xE1ch h\xE0ng. Kh\xF4ng ghi \u0111\xE8 d\u1EEF li\u1EC7u hi\u1EC7n c\xF3.");await ct(t);let r=new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Ho_Chi_Minh"}).format(new Date),o=ut(r,0),s=ut(r,-1),i=ut(r,-2),c=r.slice(0,7),d=[["0100260001","Garage \xD4 t\xF4 Th\xE0nh Ph\xE1t","SALE01","Garage \xF4 t\xF4","Qu\u1EADn 7 \xB7 TP.HCM",180],["0100260002","C\u1EEDa h\xE0ng Ph\u1EE5 t\xF9ng Minh T\xE2m","SALE01","C\u1EEDa h\xE0ng ph\u1EE5 t\xF9ng","Th\u1EE7 \u0110\u1EE9c \xB7 TP.HCM",120],["0100260003","X\u01B0\u1EDFng D\u1ECBch v\u1EE5 Nam S\xE0i G\xF2n","SALE01","X\u01B0\u1EDFng d\u1ECBch v\u1EE5","B\xECnh Ch\xE1nh \xB7 TP.HCM",100],["0100260004","Garage Qu\u1ED1c L\u1ED9 1A","SALE01","Garage \xF4 t\xF4","Qu\u1EADn 12 \xB7 TP.HCM",140],["0100260005","Trung t\xE2m B\u1EA3o d\u01B0\u1EE1ng \u0110\u1EA1i L\u1EE3i","SALE02","Garage \xF4 t\xF4","Bi\xEAn H\xF2a \xB7 \u0110\u1ED3ng Nai",200],["0100260006","X\u01B0\u1EDFng S\u1EEDa ch\u1EEFa Thu\u1EADn An","SALE02","X\u01B0\u1EDFng d\u1ECBch v\u1EE5","Thu\u1EADn An \xB7 B\xECnh D\u01B0\u01A1ng",160],["0100260007","C\u1EEDa h\xE0ng D\u1EA7u nh\u1EDDn & Ph\u1EE5 t\xF9ng Ho\xE0ng Gia","SALE02","C\u1EEDa h\xE0ng ph\u1EE5 t\xF9ng","D\u0129 An \xB7 B\xECnh D\u01B0\u01A1ng",90],["0100260008","Garage T\xE2n V\u1EA1n","SALE02","Garage \xF4 t\xF4","T\xE2n Uy\xEAn \xB7 B\xECnh D\u01B0\u01A1ng",110]],l=[{code:"0100260001",invoice:"HD-2612-01",line:1,date:o,sku:"GTX-15W40",product:"Castrol GTX 15W-40 4L",liters:96,parts:0},{code:"0100260001",invoice:"HD-2612-01",line:2,date:o,sku:"PT-LOC-01",product:"L\u1ECDc nh\u1EDBt \u0111\u1ED9ng c\u01A1 ti\xEAu chu\u1EA9n",liters:0,parts:12},{code:"0100260002",invoice:"HD-2612-02",line:1,date:r,sku:"MAG-10W40",product:"Castrol MAGNATEC 10W-40 4L",liters:48,parts:6},{code:"0100260004",invoice:"HD-2612-04",line:1,date:o,sku:"GTX-20W50",product:"Castrol GTX 20W-50 4L",liters:24,parts:4},{code:"0100260005",invoice:"HD-2612-05",line:1,date:r,sku:"EDGE-5W30",product:"Castrol EDGE 5W-30 4L",liters:120,parts:0},{code:"0100260005",invoice:"HD-2612-05",line:2,date:r,sku:"PT-BUGI-02",product:"B\u1ED9 bugi \u0111\xE1nh l\u1EEDa Iridium",liters:0,parts:16},{code:"0100260007",invoice:"HD-2612-07",line:1,date:o,sku:"GTX-20W50",product:"Castrol GTX 20W-50 4L",liters:60,parts:8},{code:"0100260001",invoice:"HD-2611-01",line:1,date:s,sku:"GTX-15W40",product:"Castrol GTX 15W-40 4L",liters:144,parts:10},{code:"0100260005",invoice:"HD-2611-05",line:1,date:s,sku:"EDGE-5W30",product:"Castrol EDGE 5W-30 4L",liters:156,parts:14},{code:"0100260001",invoice:"HD-2610-01",line:1,date:i,sku:"GTX-15W40",product:"Castrol GTX 15W-40 4L",liters:132,parts:8},{code:"0100260005",invoice:"HD-2610-05",line:1,date:i,sku:"MAG-10W40",product:"Castrol MAGNATEC 10W-40 4L",liters:108,parts:12}],h=[{code:"0100260001",invoice:"HD-2612-01",dueDate:Ae(r,12),outstanding:145e5,note:"Thanh to\xE1n \u0111\u1EE3t 1 theo h\u1EE3p \u0111\u1ED3ng."},{code:"0100260002",invoice:"HD-2611-09",dueDate:Ae(r,-7),outstanding:68e5,note:"\u0110\xE3 nh\u1EAFc k\u1EBF to\xE1n c\u1EEDa h\xE0ng \u0111\u1ED1i chi\u1EBFu."},{code:"0100260003",invoice:"HD-2610-15",dueDate:Ae(r,-35),outstanding:92e5,note:"Qu\xE1 h\u1EA1n tr\xEAn 30 ng\xE0y, h\u1EB9n thu trong tu\u1EA7n."},{code:"0100260005",invoice:"HD-2612-05",dueDate:Ae(r,15),outstanding:184e5,note:"C\xF2n trong h\u1EA1n thanh to\xE1n."},{code:"0100260007",invoice:"HD-2612-07",dueDate:r,outstanding:0,note:"\u0110\xE3 t\u1EA5t to\xE1n \u0111\u1EE7 khi giao h\xE0ng."}],g=[],C=(k,R,v)=>t.prepare(`INSERT OR IGNORE INTO crm_records(kind,id,data,version) SELECT ?,?,?,1 WHERE ${e.sql}`).bind(k,R,JSON.stringify(v),...e.args);for(let[k,R,v,y,O,P]of d){let B=l.filter(M=>M.code===k),z=B.filter(M=>M.date.startsWith(c)).reduce((M,H)=>M+H.liters,0),A=B.map(M=>M.date).sort().at(-1)||"",T=z>0;g.push(C("customer",k,{name:R,rep:v,area:O,segment:y,status:T?"\u0110\xE3 mua":"Ch\u01B0a mua",feedback:T?"\u0110\xE3 nh\u1EADp \u0111\u01A1n \u0111\u1ECBnh k\u1EF3 trong th\xE1ng.":"\u0110ang theo d\xF5i t\u1ED3n kho v\xE0 c\xF4ng n\u1EE3.",lastBuy:A,lastContact:r,contacts:1,target:P,actual:z}))}for(let k of l){let R=`${k.code}/${JSON.stringify([k.invoice,k.line])}`;g.push(C("commerce_purchase",R,k))}for(let k of h)g.push(C("commerce_debt",`${k.code}/${k.invoice}`,k));let x=[{id:"care-sample-01",data:{code:"0100260001",rep:"SALE01",type:"G\u1ECDi \u0111i\u1EC7n",at:new Date(o+"T09:00:00+07:00").toISOString(),summary:"X\xE1c nh\u1EADn giao \u0111\u1EE7 96L GTX 15W-40 v\xE0 12 l\u1ECDc nh\u1EDBt.",next:"Ki\u1EC3m tra tr\u01B0ng b\xE0y k\u1EC7 d\u1EA7u gi\u1EEFa th\xE1ng",due:Ae(r,5),done:!1,buyStatus:"\u0110\xE3 mua"}},{id:"care-sample-02",data:{code:"0100260003",rep:"SALE01",type:"Zalo / email",at:new Date(r+"T08:30:00+07:00").toISOString(),summary:"X\u01B0\u1EDFng \u0111ang thu x\u1EBFp thanh to\xE1n h\xF3a \u0111\u01A1n c\u0169 tr\u01B0\u1EDBc khi l\xEAn \u0111\u01A1n m\u1EDBi.",next:"\u0110\u1ED1i chi\u1EBFu c\xF4ng n\u1EE3 v\u1EDBi ch\u1EE7 x\u01B0\u1EDFng",due:Ae(r,2),done:!1,buyStatus:"Ch\u01B0a mua",reasonId:"reason-cong-no",reasonLabel:"C\xF4ng n\u1EE3 ch\u01B0a t\u1EA5t to\xE1n"}},{id:"care-sample-03",data:{code:"0100260006",rep:"SALE02",type:"G\u1ECDi \u0111i\u1EC7n",at:new Date(r+"T10:00:00+07:00").toISOString(),summary:"Kh\xE1ch c\xF2n t\u1ED3n kho \u0111\u1EE3t nh\u1EADp cu\u1ED1i th\xE1ng tr\u01B0\u1EDBc, h\u1EB9n tu\u1EA7n sau b\xE1o s\u1ED1 l\u01B0\u1EE3ng.",next:"G\u1ECDi l\u1EA1i ch\u1ED1t \u0111\u01A1n b\u1ED5 sung",due:Ae(r,4),done:!1,buyStatus:"Ch\u01B0a mua",reasonId:"reason-ton-kho",reasonLabel:"C\xF2n t\u1ED3n kho"}}];for(let k of x)g.push(C("care",k.id,k.data));let f={SALE01:"SALE01 \xB7 Ph\u1EE5 tr\xE1ch TP.HCM",SALE02:"SALE02 \xB7 Ph\u1EE5 tr\xE1ch \u0110\xF4ng Nam B\u1ED9"};for(let k of[-2,-1,0]){let R=ut(r,k).slice(0,7),v=[];for(let y of["SALE01","SALE02"]){let O=d.filter(H=>H[2]===y),P=O.reduce((H,Q)=>H+Q[5],0),B=l.filter(H=>H.date.startsWith(R)&&O.some(Q=>Q[0]===H.code)),z=new Map,A=0,T=0;for(let H of B)A+=H.liters,T+=H.parts,z.set(H.code,(z.get(H.code)||0)+H.liters);let M={month:R,name:f[y],liters:P,garages:O.length,actual:A,points:[...z.values()].filter(H=>H>=18).length,parts:T,groupName:"\u0110\u1ED9i kinh doanh IDS",isGroupTotal:!1};v.push(M),g.push(C("pco",`${R}-${y}`,M))}g.push(C("pco",`${R}-group`,{month:R,name:"T\u1ED5ng \u0110\u1ED9i kinh doanh IDS",liters:v.reduce((y,O)=>y+O.liters,0),garages:v.reduce((y,O)=>y+O.garages,0),actual:v.reduce((y,O)=>y+O.actual,0),points:v.reduce((y,O)=>y+O.points,0),parts:v.reduce((y,O)=>y+O.parts,0),groupName:"\u0110\u1ED9i kinh doanh IDS",isGroupTotal:!0}))}for(let k of["0100260001","0100260005"]){let R=i,v=Ae(ut(R,12),-1),y={};for(let O=0;O<3;O++){let P=ut(R,O),B=P.slice(0,4),z=Number(P.slice(5,7))-1;y[B]||=Array.from({length:3},()=>Array(12).fill(null));let A=[0,0,0];for(let T of l.filter(M=>M.code===k&&M.date.startsWith(P.slice(0,7)))){let M=T.sku.startsWith("EDGE")||T.sku.startsWith("MAG")?0:T.liters>0?1:2;A[M]+=T.liters}A.forEach((T,M)=>{y[B][M][z]=T})}g.push(C("investment",k,{code:k,start:R,end:v,asOf:r,amount:k==="0100260005"?36e6:24e6,monthly:k==="0100260005"?150:120,months:12,elapsed:3,matrix:y}))}return g.push(C("proposal","DX-IDS-01",{name:"Garage \xD4 t\xF4 Hi\u1EC7p B\xECnh",area:"Qu\u1ED1c l\u1ED9 13, Hi\u1EC7p B\xECnh Ph\u01B0\u1EDBc, Th\u1EE7 \u0110\u1EE9c",rep:"SALE01",contact:"Anh H\xF9ng \xB7 0909123456",reason:"M\u1EB7t ti\u1EC1n r\u1ED9ng 2 c\u1EA7u n\xE2ng, l\u01B0u l\u01B0\u1EE3ng 25 xe/ng\xE0y, cam k\u1EBFt tr\u01B0ng b\xE0y k\u1EC7 d\u1EA7u IDS.",status:"Ch\u1EDD xem x\xE9t",created:{at:new Date().toISOString(),by:n,role:"sale"},photos:[]})),g.push(t.prepare(`INSERT OR IGNORE INTO crm_records(kind,id,data,version) VALUES
      ('role_named','salerep01',?,1),
      ('role_named','salerep02',?,1)`).bind(JSON.stringify({role:"sale",rep:"SALE01",seedRep:"SALE01",fullName:"Nh\xE2n vi\xEAn Sale \xB7 TP.HCM",active:!0}),JSON.stringify({role:"sale",rep:"SALE02",seedRep:"SALE02",fullName:"Nh\xE2n vi\xEAn Sale \xB7 \u0110\xF4ng Nam B\u1ED9",active:!0}))),await t.batch(g),{ok:!0,customers:d.length,purchases:l.length,debts:h.length}}var Ma=t=>t.replace("/* IDS_PROPOSAL_PHOTOS */",()=>Ea),qo=Ma(Aa),Go=Ta.replace("/* IDS_COMMERCE_ADMIN */",()=>ba).replace("/* IDS_EXCEL */",()=>ya).replace("/* IDS_COMMERCE_REPORT */",()=>Sa),Ia=Ma(Go).replace("__IDS_SEED__",()=>JSON.stringify(Y).replaceAll("<","\\u003c")).replace("/* IDS_OPERATIONS */",()=>Ca).replace("/* IDS_CSS */",()=>_a);function pt(t,e=200){return new Response(t,{status:e,headers:{"content-type":"text/html; charset=utf-8","cache-control":"private, no-store"}})}var Kt=new Set(Y.directory.map(t=>String(t[0]))),Zt=u.string().regex(/^\d{10}$/),ht=u.string().trim().max(180),Jt=ht.min(1),Tn=u.string().trim().max(3e3),xe=u.number().finite().nonnegative().max(1e12).nullable(),Vt=u.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine(t=>{let e=new Date(t+"T00:00:00Z");return!isNaN(+e)&&e.toISOString().slice(0,10)===t}),Sn=u.union([Vt,u.literal("")]),Rt=u.string().trim().regex(/^[A-Za-z0-9_-]{1,40}$/),ja=u.object({name:Jt,rep:Rt,area:ht,segment:ht,status:u.enum(["","\u0110\xE3 mua","Ch\u01B0a mua"]),feedback:Tn,lastBuy:Sn,lastContact:Sn,contacts:u.number().int().min(0).max(1e7),target:xe,actual:xe}),Wo=u.object({code:Zt,rep:Rt,type:u.enum(["G\u1ECDi \u0111i\u1EC7n","Zalo / email","Gh\xE9 th\u0103m","Kh\xE1c"]),at:u.string().datetime().refine(t=>Date.parse(t)<=Date.now()+3e5),summary:Tn.min(1),next:ht,due:Sn,done:u.boolean(),buyStatus:da.optional(),reasonId:u.string().max(64).optional()}).refine(t=>!t.due||!!t.next),Vo=u.object({name:Jt,area:Jt,rep:Rt,reason:Tn.min(1),contact:ht,status:u.enum(["Ch\u1EDD xem x\xE9t","\u0110\xE3 duy\u1EC7t","T\u1EEB ch\u1ED1i"])}),Ko=u.object({month:u.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/),name:Jt,liters:xe,garages:xe,actual:xe,points:xe,parts:xe,groupName:ht.optional(),isGroupTotal:u.boolean().optional()}),Zo=u.object({code:Zt,start:Vt,end:Vt,asOf:Vt,amount:xe,monthly:u.number().positive(),months:u.number().int().positive().max(600),elapsed:u.number().int().nonnegative().max(600),matrix:u.record(u.string().regex(/^\d{4}$/),u.array(u.array(xe).length(12)).length(3))}).refine(t=>t.end>=t.start&&t.elapsed<=t.months),Jo={customer:ja,care:Wo,proposal:Vo,pco:Ko,investment:Zo},Xt=class extends Error{constructor(n,a){super(a);this.status=n}};function _(t,e){throw new Xt(t,e)}var ge="D\u1EEF li\u1EC7u \u0111\xE3 thay \u0111\u1ED5i ho\u1EB7c m\xE3 \u0111\xE3 t\u1ED3n t\u1EA1i. H\xE3y t\u1EA3i l\u1EA1i tr\u01B0\u1EDBc khi l\u01B0u.",V=()=>J.DB,K=(t,e=200,n)=>Response.json(t,{status:e,headers:{"cache-control":"no-store",...n}}),mt=(t,e)=>V().prepare("SELECT kind,id,data,version FROM crm_records WHERE kind=? AND id=?").bind(t,e).first();async function Oa(t){return Kt.has(t)||!!await mt("customer",t)}function xn(t,e,n,a,r){let o=JSON.stringify(a);return n?V().prepare("UPDATE crm_records SET data=?,version=version+1 WHERE kind=? AND id=? AND version=? AND "+r.sql).bind(o,t,e,n,...r.args):V().prepare("INSERT INTO crm_records(kind,id,data,version) SELECT ?,?,?,1 WHERE "+r.sql).bind(t,e,o,...r.args)}var $a=t=>new Response(t.body,{headers:{"content-type":"image/jpeg","cache-control":"private, no-store","x-content-type-options":"nosniff"}});async function La(t){Number(t.headers.get("content-length"))>125e5&&_(413,"\u1EA2nh g\u1EEDi trong m\u1ED9t l\u1EA7n v\u01B0\u1EE3t qu\xE1 dung l\u01B0\u1EE3ng cho ph\xE9p.");try{return await t.formData()}catch{return _(400,"D\u1EEF li\u1EC7u \u1EA3nh ch\u01B0a h\u1EE3p l\u1EC7.")}}var Xo=u.coerce.number().int().positive(),Qo=Kt,Fa=new Map(Y.directory.map(t=>[String(t[0]),String(t[2])]));async function kn(t){let e=await mt("customer",t);return e?JSON.parse(e.data).rep:Fa.get(t)}function Qt(t){return(t||"").split(",").map(e=>e.trim().replace(/\/$/,"")).filter(Boolean)}function Yo(t,e){let n=t.headers.get("origin")?.trim().replace(/\/$/,"");return!n||!e.includes(n)?{}:{"Access-Control-Allow-Origin":n,"Access-Control-Allow-Methods":"GET, POST, HEAD, OPTIONS","Access-Control-Allow-Headers":"Content-Type, Authorization, X-IDS-Session","Access-Control-Max-Age":"86400",Vary:"Origin"}}function Pa(t,e){if(!Object.keys(e).length)return t;let n=new Headers(t.headers);for(let[a,r]of Object.entries(e))n.set(a,r);return new Response(t.body,{status:t.status,headers:n})}async function es(t,e){let n=new URL(t.url),a=n.pathname.replace(/\/+$/,"")||"/",r=!1,o=Qt(J.IDS_TRUSTED_ORIGIN),s=Qt(J.IDS_CORS_ORIGIN);!r&&n.protocol!=="https:"&&_(403,"\u1EE8ng d\u1EE5ng y\xEAu c\u1EA7u k\u1EBFt n\u1ED1i HTTPS an to\xE0n."),!r&&o.length>0&&!o.includes(n.origin)&&_(403,"\u1EE8ng d\u1EE5ng ch\u01B0a c\u1EA5u h\xECnh c\u1ED5ng \u0111\u0103ng nh\u1EADp cho \u0111\u1ECBa ch\u1EC9 n\xE0y.");let i=r||o.length>0&&o.includes(n.origin),c=o.some(E=>E.endsWith(".chatgpt.site")),d=t.headers.get("origin")?.trim().replace(/\/$/,"")||"",l=!!(t.headers.get("authorization")||t.headers.get("x-ids-session")),h=d===n.origin||l&&s.includes(d);if(t.method==="GET"&&(a==="/templates/mua-hang.xlsx"||a==="/templates/cong-no.xlsx")){let E=a==="/templates/mua-hang.xlsx",Z=Uint8Array.from(atob(E?xa:ka),q=>q.charCodeAt(0)),U=E?"IDS_Mau_lich_su_mua_hang.xlsx":"IDS_Mau_cong_no.xlsx";return new Response(Z,{headers:{"Content-Type":"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet","Content-Disposition":'attachment; filename="'+U+'"',"Content-Length":String(Z.byteLength),"Cache-Control":"private, no-cache","X-Content-Type-Options":"nosniff"}})}let g=(J.IDS_ADMIN_EMAIL||"").trim().toLowerCase(),C={ownerEmail:g,adminPassword:J.IDS_ADMIN_PASSWORD,authSecret:J.IDS_AUTH_SECRET,allowGatewayIdentity:i};if(["/","/login","/api/session","/api/usernames","/api/activate","/api/auth/bootstrap","/api/auth/login","/api/auth/activate-password"].includes(a)&&(await jt(V(),Y.sales),await ct(V())),t.method==="GET"&&(a==="/"||a==="/login"))return pt(wn);let x=n.protocol==="https:";if(t.method==="POST"&&a==="/api/auth/bootstrap"){h||_(403,"Phi\xEAn g\u1EEDi d\u1EEF li\u1EC7u kh\xF4ng h\u1EE3p l\u1EC7.");let E=await ta(t,V(),C);return K(E,200,{"Set-Cookie":kt(E.token,x)})}if(t.method==="POST"&&a==="/api/auth/login"){h||_(403,"Phi\xEAn g\u1EEDi d\u1EEF li\u1EC7u kh\xF4ng h\u1EE3p l\u1EC7.");let E=await na(t,V(),Y.sales,C);return K(E,200,{"Set-Cookie":kt(E.token,x)})}if(t.method==="POST"&&a==="/api/auth/activate-password"){h||_(403,"Phi\xEAn g\u1EEDi d\u1EEF li\u1EC7u kh\xF4ng h\u1EE3p l\u1EC7.");let E=await aa(t,V(),C);return K(E,200,{"Set-Cookie":kt(E.token,x)})}if(t.method==="POST"&&a==="/api/auth/logout"){let E=Wn(x);return(t.headers.get("accept")||"").includes("text/html")&&!(t.headers.get("content-type")||"").includes("application/json")?new Response(null,{status:302,headers:{location:"/login","Set-Cookie":E,"cache-control":"private, no-store"}}):K({ok:!0},200,{"Set-Cookie":E})}let f=await Mt(t,V(),g,Y.sales,C),k=f.role==="root",R=k||f.role==="saleadmin",v=k||f.role==="director"||f.role==="supervisor",y=a.startsWith("/api/");if(t.method==="GET"&&a==="/api/session")return K({...f,chatgptGatewayMode:c});if(t.method==="POST"&&a==="/api/auth/password"){h||_(403,"Phi\xEAn g\u1EEDi d\u1EEF li\u1EC7u kh\xF4ng h\u1EE3p l\u1EC7.");let E=await ra(t,V(),f,C);return K(E,200,{"Set-Cookie":kt(E.token,x)})}if(!f.authenticated){if(t.method==="GET"&&["/sale","/director","/supervisor","/admin","/accounts"].includes(a)){let E=(c&&!J.IDS_ADMIN_PASSWORD,"/login?return_to="+encodeURIComponent(a));return new Response(null,{status:302,headers:{location:E,"cache-control":"private, no-store"}})}_(y?401:404,y?"Vui l\xF2ng \u0111\u0103ng nh\u1EADp.":"Kh\xF4ng t\xECm th\u1EA5y trang.")}if(t.method==="GET"&&["/sale","/director","/supervisor","/admin","/accounts"].includes(a))return a==="/admin"&&R?pt(Ia):a==="/accounts"&&k?pt(Da):(a==="/director"||a==="/supervisor")&&v?pt(Ia):a==="/sale"&&(k||f.role==="sale")?pt(qo):pt(wn,403);if(a==="/api/activate"&&t.method==="POST")return h||_(403,"Phi\xEAn g\u1EEDi d\u1EEF li\u1EC7u kh\xF4ng h\u1EE3p l\u1EC7."),K(await ea(t,V(),f,g));f.role||_(403,"T\xE0i kho\u1EA3n ch\u01B0a \u0111\u01B0\u1EE3c c\u1EA5p quy\u1EC1n CRM.");let O=Ra(f,f.userId,g);if(a.startsWith("/api/commerce/"))return fa({db:V(),session:f,grant:O,base:Y.directory,known:Qo,sales:Y.sales,exists:Oa,assignedRep:kn},t,n,a,h);if(a==="/api/bootstrap-sample"&&t.method==="POST")return R||_(403,"Ch\u1EC9 Sale Admin ho\u1EB7c Admin Root \u0111\u01B0\u1EE3c n\u1EA1p d\u1EEF li\u1EC7u m\u1EABu."),h||_(403,"Phi\xEAn g\u1EEDi d\u1EEF li\u1EC7u kh\xF4ng h\u1EE3p l\u1EC7."),K(await Wt(V(),O,f.username||f.email||"adminroot"));if(a==="/api/usernames"){if(k||_(403,"Qu\u1EA3n l\xFD t\xE0i kho\u1EA3n y\xEAu c\u1EA7u quy\u1EC1n Admin Root."),t.method==="GET")return K(await Qn(V(),Y.sales));if(t.method==="POST")return h||_(403,"Phi\xEAn g\u1EEDi d\u1EEF li\u1EC7u kh\xF4ng h\u1EE3p l\u1EC7."),K(await Yn(t,V(),f,E=>Rt.safeParse(E).success))}if(a==="/api/accounts"){if(k||_(403,"Qu\u1EA3n l\xFD t\xE0i kho\u1EA3n y\xEAu c\u1EA7u quy\u1EC1n Admin Root."),t.method==="GET")return K(await Jn(V(),g,Y.sales));if(t.method==="POST")return h||_(403,"Phi\xEAn g\u1EEDi d\u1EEF li\u1EC7u kh\xF4ng h\u1EE3p l\u1EC7."),K(await Xn(t,V(),f,g,E=>Rt.safeParse(E).success))}if(t.method==="GET"&&a==="/api/state"){let{results:E}=await V().prepare("SELECT * FROM crm_records WHERE kind IN ('customer','care','proposal','pco','investment') ORDER BY kind,id").all(),Z=E.map(q=>({...q,data:JSON.parse(q.data)})),U={admin:R,canReview:v,canManageAccounts:k,role:f.role,username:f.username,fullName:f.fullName,email:f.email,rep:f.rep,authSource:f.authSource};if(k&&n.searchParams.get("workspace")==="sale"){let{results:q}=await V().prepare("SELECT DISTINCT json_extract(data,'$.rep') AS rep FROM crm_records WHERE kind IN ('role_named','role_grant') AND json_extract(data,'$.role')='sale'").all(),ke=new Set([...Object.keys(Y.sales),...Z.map(Ie=>Ie.data.rep),...q.map(Ie=>Ie.rep)].filter(Boolean)),oe=Y.sales,en=[...ke].sort().map(Ie=>({code:Ie,name:oe[Ie]||Ie})),le=n.searchParams.get("rep");le&&!ke.has(le)&&_(400,"M\xE3 Sale ch\u01B0a \u0111\u01B0\u1EE3c \u0111\u0103ng k\xFD.");let ft=le||en[0]?.code||"";return K({...U,...un(Y.directory,Z,ft),rep:ft,reps:en})}return K({...U,...f.role==="sale"?un(Y.directory,Z,f.rep):{rows:Z}})}if(t.method==="GET"&&a.startsWith("/api/photo/")){let E=a.slice(11),Z=await mt("care",E),U=Z&&JSON.parse(Z.data);(!U||f.role==="sale"&&(U.rep!==f.rep||await kn(U.code)!==f.rep))&&_(404,"Kh\xF4ng t\xECm th\u1EA5y \u1EA3nh.");let q=U.photo&&await J.BUCKET.get(U.photo);return q||_(404,"Kh\xF4ng t\xECm th\u1EA5y \u1EA3nh."),$a(q)}let P=/^\/api\/proposals\/([a-zA-Z0-9-]{1,60})\/(photos|review)(?:\/([a-f0-9-]{36}))?$/.exec(a);if(P&&t.method==="GET"&&P[2]==="photos"&&P[3]){let[,E,,Z]=P,U=await mt("proposal",E),q=U&&JSON.parse(U.data);(!q||f.role==="sale"&&q.rep!==f.rep||!q.photos?.some(oe=>oe.id===Z))&&_(404,"Kh\xF4ng t\xECm th\u1EA5y \u1EA3nh m\u1EDF \u0111i\u1EC3m.");let ke=await J.BUCKET.get(fn(E,Z));return ke||_(404,"Kh\xF4ng t\xECm th\u1EA5y \u1EA3nh m\u1EDF \u0111i\u1EC3m."),$a(ke)}if(t.method!=="POST"&&_(404,"Kh\xF4ng t\xECm th\u1EA5y trang."),h||_(403,"Phi\xEAn g\u1EEDi d\u1EEF li\u1EC7u kh\xF4ng h\u1EE3p l\u1EC7."),P&&!P[3]){let[,E,Z]=P;Z==="review"&&!v&&_(403,"Ch\u1EC9 Gi\xE1m \u0111\u1ED1c, Gi\xE1m s\xE1t ho\u1EB7c Admin Root \u0111\u01B0\u1EE3c duy\u1EC7t \u0111\u1EC1 xu\u1EA5t."),Z==="photos"&&!(R||f.role==="sale")&&_(403,"T\xE0i kho\u1EA3n n\xE0y ch\u1EC9 xem \u1EA3nh v\xE0 x\xE9t duy\u1EC7t \u0111\u1EC1 xu\u1EA5t.");let U=await mt("proposal",E);U||_(404,"Kh\xF4ng t\xECm th\u1EA5y \u0111\u1EC1 xu\u1EA5t m\u1EDF \u0111i\u1EC3m.");let q=JSON.parse(U.data);f.role==="sale"&&q.rep!==f.rep&&_(404,"Kh\xF4ng t\xECm th\u1EA5y \u0111\u1EC1 xu\u1EA5t m\u1EDF \u0111i\u1EC3m."),q.status!==Gt&&_(409,"\u0110\u1EC1 xu\u1EA5t \u0111\xE3 c\xF3 quy\u1EBFt \u0111\u1ECBnh. H\xE3y t\u1EA3i l\u1EA1i \u0111\u1EC3 xem k\u1EBFt qu\u1EA3.");let ke=[];try{let oe;if(Z==="review"){let le=Na(await t.json(),f);oe=le.version,Object.assign(q,{status:le.status,review:le.review})}else{let le=await La(t);oe=Xo.parse(le.get("version")),oe!==U.version&&_(409,ge);let ft=le.getAll("photo");ft.length||_(400,"Vui l\xF2ng ch\u1ECDn \u1EA3nh c\u1EA7n b\u1ED5 sung."),q.photos=await yn(J.BUCKET,E,q,ft,f,ke),q.updated=lt(f)}return oe!==U.version&&_(409,ge),(await xn("proposal",E,oe,q,O).run()).meta.changes||_(409,ge),K({row:{kind:"proposal",id:E,data:q,version:oe+1}})}catch(oe){throw await vn(J.BUCKET,ke),oe}}if(!R&&f.role!=="sale"&&_(403,"T\xE0i kho\u1EA3n n\xE0y c\xF3 quy\u1EC1n xem b\xE1o c\xE1o v\xE0 x\xE9t duy\u1EC7t \u0111\u1EC1 xu\u1EA5t m\u1EDF \u0111i\u1EC3m."),a==="/api/import"){R||_(403,"Ch\u1EC9 qu\u1EA3n tr\u1ECB vi\xEAn \u0111\u01B0\u1EE3c nh\u1EADp d\u1EEF li\u1EC7u.");let E=u.array(u.object({id:Zt,data:ja})).min(1).max(200).parse(await t.json());return(new Set(E.map(U=>U.id)).size!==E.length||E.some(U=>Kt.has(U.id)))&&_(409,ge),(await V().batch(E.map(U=>xn("customer",U.id,0,U.data,O)))).some(U=>!U.meta.changes)&&_(409,ge),K({count:E.length})}a!=="/api/save"&&_(404,"Kh\xF4ng t\xECm th\u1EA5y trang.");let B,z=[];if(t.headers.get("content-type")?.startsWith("multipart/form-data")){let E=await La(t);B=JSON.parse(String(E.get("record"))),z=E.getAll("photo")}else B=await t.json();let{kind:A,id:T,version:M,create:H}=u.object({kind:u.enum(["customer","care","proposal","pco","investment"]),id:u.string().regex(/^[a-zA-Z0-9-]{1,60}$/),version:u.number().int().nonnegative(),create:u.boolean()}).parse(B);!R&&(!H||M!==0||!["care","proposal"].includes(A))&&_(403,"Thao t\xE1c n\xE0y c\u1EA7n quy\u1EC1n qu\u1EA3n tr\u1ECB.");let Q=await mt(A,T);(Q?.version||0)!==M&&_(409,ge),!R&&(A!=="care"&&A!=="proposal"||Q)&&_(403,"Thao t\xE1c n\xE0y c\u1EA7n quy\u1EC1n qu\u1EA3n tr\u1ECB.");let W=Q?JSON.parse(Q.data):null,p=Jo[A].parse(B.data),I=k&&n.searchParams.get("workspace")==="sale";I&&(!H||M!==0||!["care","proposal"].includes(A)||p.rep!==n.searchParams.get("rep"))&&_(403,"H\u1ED3 s\u01A1 ph\u1EA3i thu\u1ED9c m\xE3 Sale \u0111ang ch\u1ECDn."),!R&&(p.rep!==f.rep||A==="care"&&await kn(p.code)!==f.rep)&&_(403,"Ch\u1EC9 \u0111\u01B0\u1EE3c ghi ho\u1EA1t \u0111\u1ED9ng trong ph\u1EA1m vi Sale ph\u1EE5 tr\xE1ch."),A==="customer"&&(Zt.parse(T),H&&Kt.has(T)&&_(409,ge)),(A==="investment"||A==="care")&&(await Oa(p.code)||_(400,"M\xE3 kh\xE1ch h\xE0ng ch\u01B0a c\xF3 trong danh m\u1EE5c."),W&&W.code!==p.code&&_(400,"M\xE3 kh\xE1ch h\xE0ng \u0111\xE3 \u0111\u01B0\u1EE3c c\u1ED1 \u0111\u1ECBnh.")),A==="investment"&&p.code!==T&&_(400,"M\xE3 h\u1EE3p \u0111\u1ED3ng ph\u1EA3i kh\u1EDBp m\xE3 kh\xE1ch h\xE0ng."),A==="proposal"&&(W&&W.status!==Gt&&_(409,"\u0110\u1EC1 xu\u1EA5t \u0111\xE3 c\xF3 quy\u1EBFt \u0111\u1ECBnh v\xE0 \u0111\u01B0\u1EE3c gi\u1EEF nguy\xEAn \u0111\u1EC3 \u0111\u1ED1i chi\u1EBFu."),!W&&!H&&_(409,ge),p.status!==Gt&&_(403,"H\xE3y s\u1EED d\u1EE5ng ch\u1EE9c n\u0103ng x\xE9t duy\u1EC7t \u0111\u1EC3 ghi nh\u1EADn quy\u1EBFt \u0111\u1ECBnh."),W?Object.assign(p,{...W,...p,updated:lt(f)}):p.created=lt(f)),z.length&&A!=="proposal"&&!(A==="care"&&!W&&p.type==="Gh\xE9 th\u0103m"&&z.length===1)&&_(400,"\u1EA2nh ch\u01B0a g\u1EAFn \u0111\xFAng lo\u1EA1i h\u1ED3 s\u01A1.");let G=A==="care"?await pa(V(),p,W):null,gt=[];try{if(A==="proposal"&&(p.photos=await yn(J.BUCKET,T,W||{},z,f,gt)),A==="care"&&(W&&W.type!==p.type&&_(400,"Lo\u1EA1i ho\u1EA1t \u0111\u1ED9ng \u0111\xE3 \u0111\u01B0\u1EE3c c\u1ED1 \u0111\u1ECBnh."),p.type==="Gh\xE9 th\u0103m"))if(W)p.at=W.at,p.photo=W.photo;else{let U=await bn(z[0],"Gh\xE9 th\u0103m c\u1EA7n \u1EA3nh ch\u1EE5p tr\u1EF1c ti\u1EBFp d\u01B0\u1EDBi 2 MB."),q="visits/"+crypto.randomUUID()+".jpg";await J.BUCKET.put(q,U),gt.push(q),p.photo=q,p.at=new Date().toISOString()}let E=O;A==="care"&&(f.role==="sale"||I)&&(E={sql:O.sql+" AND "+"COALESCE((SELECT json_extract(data,'$.rep') FROM crm_records WHERE kind='customer' AND id=?),?)=?",args:[...O.args,p.code,Fa.get(p.code)||"",p.rep]}),G&&(E={sql:E.sql+" AND "+G.sql,args:[...E.args,...G.args]}),(await xn(A,T,M,p,E).run()).meta.changes||_(409,ge)}catch(E){throw await vn(J.BUCKET,gt),E}return K({row:{kind:A,id:T,version:M+1,data:p}})}async function Cn(t){let e=[...Qt(J.IDS_CORS_ORIGIN),...Qt(J.IDS_TRUSTED_ORIGIN)],n=Yo(t,e);if(t.method==="OPTIONS")return new Response(null,{status:204,headers:n});try{return Pa(await es(t,n),n)}catch(a){let r;if(a instanceof Xt||a instanceof F)r=K({error:a.message},a.status);else if(a instanceof u.ZodError||a instanceof SyntaxError){let o=a instanceof u.ZodError&&a.issues[0]?.message&&a.issues[0].message!=="Required"?a.issues[0].message:"D\u1EEF li\u1EC7u ch\u01B0a h\u1EE3p l\u1EC7. Ki\u1EC3m tra m\xE3, ng\xE0y v\xE0 c\xE1c tr\u01B0\u1EDDng b\u1EAFt bu\u1ED9c.";r=K({error:o},400)}else String(a).includes("UNIQUE constraint")?r=K({error:ge},409):(console.error("IDS request failed",a instanceof Error?a.name:"error"),r=K({error:"Ch\u01B0a th\u1EC3 x\u1EED l\xFD d\u1EEF li\u1EC7u. Vui l\xF2ng th\u1EED l\u1EA1i."},503));return Pa(r,n)}}var Ha=Cn,za=Cn;async function ts(t){let e=await Cn(new Request(t.url,{method:"GET",headers:t.headers}));return new Response(null,{status:e.status,headers:e.headers})}var Ua=ts;var Yt=null;async function Ba(t){return Yt||(Yt=t.batch([t.prepare("CREATE TABLE IF NOT EXISTS crm_records (kind TEXT NOT NULL, id TEXT NOT NULL, data TEXT NOT NULL, version INTEGER NOT NULL, PRIMARY KEY (kind, id))"),t.prepare("CREATE TABLE IF NOT EXISTS crm_blobs (key TEXT PRIMARY KEY NOT NULL, body TEXT NOT NULL, updated_at TEXT NOT NULL)")]).then(()=>{}).catch(e=>{throw Yt=null,e})),Yt}function ns(t){let e="";for(let a=0;a<t.length;a+=32768)e+=String.fromCharCode(...t.subarray(a,a+32768));return btoa(e)}function as(t){let e=atob(t),n=new Uint8Array(e.length);for(let a=0;a<e.length;a++)n[a]=e.charCodeAt(a);return n}function rs(t){return{async put(n,a){let r;return a instanceof Uint8Array?r=a:a instanceof ArrayBuffer?r=new Uint8Array(a):ArrayBuffer.isView(a)?r=new Uint8Array(a.buffer,a.byteOffset,a.byteLength):a instanceof Blob?r=new Uint8Array(await a.arrayBuffer()):typeof a=="string"?r=new TextEncoder().encode(a):a?r=new Uint8Array(await new Response(a).arrayBuffer()):r=new Uint8Array(0),await t.prepare("INSERT OR REPLACE INTO crm_blobs(key,body,updated_at) VALUES(?,?,?)").bind(n,ns(r),new Date().toISOString()).run(),null},async get(n){let a=await t.prepare("SELECT body FROM crm_blobs WHERE key=?").bind(n).first();return a?.body?{body:as(a.body)}:null},async delete(n){let a=Array.isArray(n)?n:[n];a.length&&await t.batch(a.map(r=>t.prepare("DELETE FROM crm_blobs WHERE key=?").bind(r)))}}}function qa(t){return(t||"").split(",").map(e=>e.trim().replace(/\/$/,"")).filter(Boolean)}function os(t,e){let n=t.headers.get("origin")?.trim().replace(/\/$/,""),a=[...qa(e.IDS_CORS_ORIGIN),...qa(e.IDS_TRUSTED_ORIGIN)];return!n||!a.includes(n)?{}:{"Access-Control-Allow-Origin":n,"Access-Control-Allow-Methods":"GET, POST, HEAD, OPTIONS","Access-Control-Allow-Headers":"Content-Type, Authorization, X-IDS-Session","Access-Control-Max-Age":"86400",Vary:"Origin"}}var ss={async fetch(t,e){let n=new URL(t.url),a=n.pathname.replace(/\/+$/,"")||"/",r=os(t,e);if(t.method==="OPTIONS")return new Response(null,{status:204,headers:r});if(t.method==="GET"&&a==="/favicon.ico")return new Response(null,{status:204});if(t.method==="GET"&&a==="/api/health"){let s=!!e.DB,i=!!e.BUCKET,c=!1;return s&&(await Ba(e.DB),await jt(e.DB,Y.sales),c=!!(await Mt(t,e.DB,(e.IDS_ADMIN_EMAIL||"").trim().toLowerCase(),Y.sales,{adminPassword:e.IDS_ADMIN_PASSWORD,authSecret:e.IDS_AUTH_SECRET,allowGatewayIdentity:!1})).needsBootstrap),Response.json({ok:s,service:"ids-crm-tool",d1Bound:s,r2Bound:i,photoStorage:i?"r2":"d1",needsBootstrap:c,standaloneReady:s},{status:s?200:503,headers:{"cache-control":"no-store",...r}})}if(!e.DB)return Response.json({error:"M\xE1y ch\u1EE7 Worker ch\u01B0a g\u1EAFn c\u01A1 s\u1EDF d\u1EEF li\u1EC7u D1 (binding: DB). H\xE3y g\u1EAFn D1 trong Cloudflare Worker -> Settings -> Bindings."},{status:503,headers:{"cache-control":"no-store",...r}});if(await Ba(e.DB),!e.BUCKET){let s=rs(e.DB);try{e.BUCKET=s}catch{}try{J.BUCKET=s}catch{}}let o=t;if(n.protocol==="http:"&&["localhost","127.0.0.1","[::1]"].includes(n.hostname)){let s=new URL(t.url);s.protocol="https:";let i=new Headers(t.headers);i.get("origin")===n.origin&&i.set("origin",s.origin),o=new Request(s.toString(),{method:t.method,headers:i,body:["GET","HEAD"].includes(t.method)?void 0:t.body,duplex:"half"})}return o.method==="HEAD"?Ua(o):o.method==="POST"?za(o):Ha(o)}},Ga=ss;async function qi(t,e){return En(e),Ga.fetch(t,e)}async function Gi(t){try{await Wt(t,{kind:"root",id:"local:adminroot"},"adminroot")}catch{}}export{qi as dispatchStandalone,Gi as seedInitialCrmSample};
