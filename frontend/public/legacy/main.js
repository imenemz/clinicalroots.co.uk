/*! @license DOMPurify 3.5.2 | (c) Cure53 and other contributors | Released under the Apache license 2.0 and Mozilla Public License 2.0 | github.com/cure53/DOMPurify/blob/3.5.2/LICENSE */
(function(e,t){typeof exports==`object`&&typeof module<`u`?module.exports=t():typeof define==`function`&&define.amd?define([],t):(e=typeof globalThis<`u`?globalThis:e||self,e.DOMPurify=t())})(this,function(){"use strict";function e(e,t){this.v=e,this.k=t}function t(e,t){(t==null||t>e.length)&&(t=e.length);for(var n=0,r=Array(t);n<t;n++)r[n]=e[n];return r}function n(e,t){var n=e==null?null:typeof Symbol<`u`&&e[Symbol.iterator]||e[`@@iterator`];if(Array.isArray(e)&&(n==null||n===(typeof Symbol<`u`&&[][Symbol.iterator])||n===[][`@@iterator`]))return e;if(n!=null){var r,i,a,o,s=[],c=!0,l=!1;try{if(a=(n=n.call(e)).next,t===0){if(Object(n)!==n)return;c=!1}else for(;!(c=(r=a.call(n)).done)&&(s.push(r.value),s.length!==t);c=!0);}catch(e){l=!0,i=e}finally{try{if(!c&&(o=n.return)!=null&&(o=o.call(n),Object(o)!==o))return}finally{if(l)throw i}}return s}}
/*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */
function r(e,t){return n(e,t)||i(e,t)||function(){throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}()}function i(e,n){if(e){if(typeof e==`string`)return t(e,n);var r={}.toString.call(e).slice(8,-1);return r===`Object`&&e.constructor&&(r=e.constructor.name),r===`Map`||r===`Set`?Array.from(e):r===`Arguments`||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)?t(e,n):void 0}}function a(t){var n,r;function i(n,r){try{var o=t[n](r),s=o.value,c=s instanceof e;Promise.resolve(c?s.v:s).then(function(e){if(c){var r=n===`return`&&s.k?n:`next`;if(!s.k||e.done)return i(r,e);e=t[r](e).value}a(!!o.done,e)},function(e){i(`throw`,e)})}catch(e){a(2,e)}}function a(e,t){e===2?n.reject(t):n.resolve({value:t,done:e}),(n=n.next)?i(n.key,n.arg):r=null}this._invoke=function(e,t){return new Promise(function(a,o){var s={key:e,arg:t,resolve:a,reject:o,next:null};r?r=r.next=s:(n=r=s,i(e,t))})},typeof t.return!=`function`&&(this.return=void 0)}a.prototype[typeof Symbol==`function`&&Symbol.asyncIterator||`@@asyncIterator`]=function(){return this},a.prototype.next=function(e){return this._invoke(`next`,e)},a.prototype.throw=function(e){return this._invoke(`throw`,e)},a.prototype.return=function(e){return this._invoke(`return`,e)};let o=Object.entries,s=Object.keys,c=Object.setPrototypeOf,l=Object.getPrototypeOf,u=Object.getOwnPropertyDescriptor,d=Object.freeze,f=Object.seal,p=Object.create,m=Reflect.apply,ee=Reflect.construct,h={element:1,text:3,processingInstruction:7,comment:8,document:9,documentFragment:11},g=A(Array.prototype.forEach),te=A(Array.prototype.lastIndexOf),ne=A(Array.prototype.pop),_=A(Array.prototype.push),re=A(Array.prototype.slice),ie=A(Array.prototype.splice),v=Array.isArray,ae=j(Set),oe=A(Set.prototype.add),se=A(Set.prototype.has),ce=A(Set.prototype.delete),le=j(Map),ue=A(Map.prototype.get),y=A(Map.prototype.set),b=A(String.prototype.toLowerCase),de=A(String.prototype.toString),et=A(String.prototype.match),x=A(String.prototype.replace),S=A(String.prototype.indexOf),tt=A(String.prototype.trim),C=A(Number.prototype.toString),nt=A(Boolean.prototype.toString),w=typeof BigInt>`u`?null:A(BigInt.prototype.toString),T=typeof Symbol>`u`?null:A(Symbol.prototype.toString),E=A(Object.prototype.hasOwnProperty),D=A(Object.prototype.toString),rt=RegExp.prototype.test,O=function(e,t){return e instanceof RegExp&&(e.lastIndex=0),m(rt,e,[t])},k=j(TypeError);function A(e){return function(t){var n=[...arguments].slice(1);return m(e,t,n)}}function j(e){return function(){return ee(e,[...arguments])}}function M(e,t){let n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:b;if(c(e,null),!v(t))return e;let r=t.length;for(;r--;){let i=t[r];e[typeof i==`string`?n(i):i]=!0}return e}function it(e){let t=[];for(let n=0;n<e.length;n++)t[n]=E(e,n)?e[n]:null;return t}function at(e){let t=p(null);for(let i of o(e)){var n=r(i,2);let e=n[0],a=n[1];t[e]=v(a)?it(a):a&&typeof a==`object`&&a.constructor===Object?at(a):a}return t}function ot(e){let t=p(null),n=s(e),r=n.length;for(;r--;)t[n[r]]=e[n[r]];return t}function st(e){switch(typeof e){case`string`:return e;case`number`:return C(e);case`boolean`:return nt(e);case`bigint`:return w?w(e):`0`;case`symbol`:return T?T(e):`Symbol()`;case`undefined`:return D(e);case`function`:case`object`:{if(e===null)return D(e);let t=e,n=N(t,`toString`);if(typeof n==`function`){let e=n(t);return typeof e==`string`?e:D(e)}return D(e)}default:return D(e)}}function N(e,t){for(;e!==null;){let n=u(e,t);if(n){if(n.get)return A(n.get);if(typeof n.value==`function`)return A(n.value)}e=l(e)}return function(){return null}}function ct(e,t){for(;e!==null;){let n=u(e,t);if(n)return n.get?A(n.get):null;e=l(e)}return null}function lt(e){if(!e)return!1;try{return O(e,``),!0}catch(e){return!1}}let ut=d(/* @__PURE__ */ `a.abbr.acronym.address.area.article.aside.audio.b.bdi.bdo.big.blink.blockquote.body.br.button.canvas.caption.center.cite.code.col.colgroup.content.data.datalist.dd.decorator.del.details.dfn.dialog.dir.div.dl.dt.element.em.fieldset.figcaption.figure.font.footer.form.h1.h2.h3.h4.h5.h6.head.header.hgroup.hr.html.i.img.input.ins.kbd.label.legend.li.main.map.mark.marquee.menu.menuitem.meter.nav.nobr.ol.optgroup.option.output.p.picture.pre.progress.q.rp.rt.ruby.s.samp.search.section.select.shadow.slot.small.source.spacer.span.strike.strong.style.sub.summary.sup.table.tbody.td.template.textarea.tfoot.th.thead.time.tr.track.tt.u.ul.var.video.wbr`.split(`.`)),dt=d(/* @__PURE__ */ `svg.a.altglyph.altglyphdef.altglyphitem.animatecolor.animatemotion.animatetransform.circle.clippath.defs.desc.ellipse.filter.font.g.glyph.glyphref.hkern.image.line.lineargradient.marker.mask.metadata.mpath.path.pattern.polygon.polyline.radialgradient.rect.stop.style.switch.symbol.text.textpath.title.tref.tspan.view.vkern`.split(`.`)),en=d([`feBlend`,`feColorMatrix`,`feComponentTransfer`,`feComposite`,`feConvolveMatrix`,`feDiffuseLighting`,`feDisplacementMap`,`feDistantLight`,`feDropShadow`,`feFlood`,`feFuncA`,`feFuncB`,`feFuncG`,`feFuncR`,`feGaussianBlur`,`feImage`,`feMerge`,`feMergeNode`,`feMorphology`,`feOffset`,`fePointLight`,`feSpecularLighting`,`feSpotLight`,`feTile`,`feTurbulence`]),tn=d([`animate`,`color-profile`,`cursor`,`discard`,`font-face`,`font-face-format`,`font-face-name`,`font-face-src`,`font-face-uri`,`foreignobject`,`hatch`,`hatchpath`,`mesh`,`meshgradient`,`meshpatch`,`meshrow`,`missing-glyph`,`script`,`set`,`solidcolor`,`unknown`,`use`]),nn=d(/* @__PURE__ */ `math.menclose.merror.mfenced.mfrac.mglyph.mi.mlabeledtr.mmultiscripts.mn.mo.mover.mpadded.mphantom.mroot.mrow.ms.mspace.msqrt.mstyle.msub.msup.msubsup.mtable.mtd.mtext.mtr.munder.munderover.mprescripts`.split(`.`)),rn=d([`maction`,`maligngroup`,`malignmark`,`mlongdiv`,`mscarries`,`mscarry`,`msgroup`,`mstack`,`msline`,`msrow`,`semantics`,`annotation`,`annotation-xml`,`none`]),an=d([`#text`]),on=d(/* @__PURE__ */ `accept.action.align.alt.autocapitalize.autocomplete.autopictureinpicture.autoplay.background.bgcolor.border.capture.cellpadding.cellspacing.checked.cite.class.clear.color.cols.colspan.command.commandfor.controls.controlslist.coords.crossorigin.datetime.decoding.default.dir.disabled.disablepictureinpicture.disableremoteplayback.download.draggable.enctype.enterkeyhint.exportparts.face.for.headers.height.hidden.high.href.hreflang.id.inert.inputmode.integrity.ismap.kind.label.lang.list.loading.loop.low.max.maxlength.media.method.min.minlength.multiple.muted.name.nonce.noshade.novalidate.nowrap.open.optimum.part.pattern.placeholder.playsinline.popover.popovertarget.popovertargetaction.poster.preload.pubdate.radiogroup.readonly.rel.required.rev.reversed.role.rows.rowspan.spellcheck.scope.selected.shape.size.sizes.slot.span.srclang.start.src.srcset.step.style.summary.tabindex.title.translate.type.usemap.valign.value.width.wrap.xmlns`.split(`.`)),sn=d(/* @__PURE__ */ `accent-height.accumulate.additive.alignment-baseline.amplitude.ascent.attributename.attributetype.azimuth.basefrequency.baseline-shift.begin.bias.by.class.clip.clippathunits.clip-path.clip-rule.color.color-interpolation.color-interpolation-filters.color-profile.color-rendering.cx.cy.d.dx.dy.diffuseconstant.direction.display.divisor.dominant-baseline.dur.edgemode.elevation.end.exponent.fill.fill-opacity.fill-rule.filter.filterunits.flood-color.flood-opacity.font-family.font-size.font-size-adjust.font-stretch.font-style.font-variant.font-weight.fx.fy.g1.g2.glyph-name.glyphref.gradientunits.gradienttransform.height.href.id.image-rendering.in.in2.intercept.k.k1.k2.k3.k4.kerning.keypoints.keysplines.keytimes.lang.lengthadjust.letter-spacing.kernelmatrix.kernelunitlength.lighting-color.local.marker-end.marker-mid.marker-start.markerheight.markerunits.markerwidth.maskcontentunits.maskunits.max.mask.mask-type.media.method.mode.min.name.numoctaves.offset.operator.opacity.order.orient.orientation.origin.overflow.paint-order.path.pathlength.patterncontentunits.patterntransform.patternunits.pointer-events.points.preservealpha.preserveaspectratio.primitiveunits.r.rx.ry.radius.refx.refy.repeatcount.repeatdur.restart.result.rotate.scale.seed.shape-rendering.slope.specularconstant.specularexponent.spreadmethod.startoffset.stddeviation.stitchtiles.stop-color.stop-opacity.stroke-dasharray.stroke-dashoffset.stroke-linecap.stroke-linejoin.stroke-miterlimit.stroke-opacity.stroke.stroke-width.style.surfacescale.systemlanguage.tabindex.tablevalues.targetx.targety.transform.transform-origin.text-anchor.text-decoration.text-orientation.text-rendering.textlength.type.u1.u2.unicode.values.vector-effect.viewbox.visibility.version.vert-adv-y.vert-origin-x.vert-origin-y.width.word-spacing.wrap.writing-mode.xchannelselector.ychannelselector.x.x1.x2.xmlns.y.y1.y2.z.zoomandpan`.split(`.`)),cn=d(/* @__PURE__ */ `accent.accentunder.align.bevelled.close.columnalign.columnlines.columnspacing.columnspan.denomalign.depth.dir.display.displaystyle.encoding.fence.frame.height.href.id.largeop.length.linethickness.lquote.lspace.mathbackground.mathcolor.mathsize.mathvariant.maxsize.minsize.movablelimits.notation.numalign.open.rowalign.rowlines.rowspacing.rowspan.rspace.rquote.scriptlevel.scriptminsize.scriptsizemultiplier.selection.separator.separators.stretchy.subscriptshift.supscriptshift.symmetric.voffset.width.xmlns`.split(`.`)),ln=d([`xlink:href`,`xml:id`,`xlink:title`,`xml:space`,`xmlns:xlink`]),un=f(/{{[\w\W]*|^[\w\W]*}}/g),dn=f(/<%[\w\W]*|^[\w\W]*%>/g),er=f(/\${[\w\W]*/g),tr=f(/{{|}}|\${|<%|%>/),nr=f(/[{}%$<]+$/g),rr=f(/[^\t\n\f\r ]/),ir=f(/\u0000/g),ar=f(/^data-[\-\w.\u00B7-\uFFFF]+$/),or=f(/^aria-[\-\w]+$/),sr=f(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i),cr=f(/^(?:\w+script|data):/i),lr=f(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g),ur=f(/^html$/i),dr=f(/^[a-z][.\w]*(-[.\w]+)+$/i),ei=f(/<[/\w!]/g),ti=f(/<[/\w]/g),ni=f(/<[/\w]|^-?>|--!?>|<!-$/g),ri=f(/<\/no(script|embed|frames)/i),ii=f(/\/>/i),ai=f(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i),oi=f(/^[\r\n\t ]+/);function si(e){let t=e.getAttributes,n=e.getChildNodes,r=e.getParentNode,i=e.getShadowRoot,a=e.removeChild,o=e.MutationObserver,s=e.readNodeType,c=e.readNodeName,l=e.isDocumentFragment,u=e.stripAttributeNode,d=e.isPatchLinkageAttribute,f=e.transformCase,p=e.isAllowedAttribute,m=e.isSafeForXml,ee=e.getRemoved,te=e.createNodeIterator,ne=e.sanitizeNode,ie=e.runShadowNodeHooks,v=null,b=null,de=function(){return{visitedNodes:v,returnCounts:b}},et=function(){v=ae(),b=le()},x=function(e){v=e.visitedNodes,b=e.returnCounts},S=function(e,t){let r=arguments.length>2&&arguments[2]!==void 0&&arguments[2],a=[e];for(;a.length>0;){let e=a.pop();if(t(e)===!1)continue;if(r&&s(e)===h.element){let t=i(e);l(t)&&a.push(t)}let o=n(e);if(o)for(let e=o.length-1;e>=0;--e)a.push(o[e])}},tt=function(e,n){let r=t(e);if(r)for(let t=r.length-1;t>=0;--t){let i=r[t],a=i&&i.name;typeof a==`string`&&!(n&&p(a))&&u(e,i,a)}},C=function(e){S(e,e=>{s(e)===h.element&&tt(e,!0)})},nt=function(e){C(e);let t=n(e);t&&g(re(t),t=>{try{a(e,t)}catch(e){}}),s(e)===h.element&&tt(e,!1)},w=function(e){let t=[];return S(e,e=>{t.push(e)},!0),t},T=function(e){let t=null;return o&&g(e,e=>{s(e)===h.element&&f(c(e))===`selectedcontent`&&(t=t||new o(()=>void 0),t.observe(e,{childList:!0}))}),t},E=function(e){g(e.takeRecords(),e=>{g(e.addedNodes,C),g(e.removedNodes,C)}),e.disconnect()},D=function(e,t){let n=ae();g(w(e),e=>{s(e)===h.element&&oe(n,e)}),g(t,e=>{s(e)===h.element&&!se(n,e)&&tt(e,!0)})},rt=function(e,t){let n=!1;return g(ee(),t=>{t.element&&(n=n||t.element===e,C(t.element))}),D(e,t),n},A=function(e,t){nt(e),rt(e,t)},j=`the tree kept changing during in-place sanitization; refusing to return it`,M=function(e){if(!v)return;oe(v,e);let t=ue(b,e);if(t!==void 0){if(t>=8)throw k(j);y(b,e,t+1)}},it=function(e){v&&(ce(v,e),ue(b,e)===void 0&&y(b,e,0))},at=function(e,t,n,r){let i=te(e),a;for(;a=i.nextNode();)se(r,a)&&!se(v,a)&&(t&&ie(a),ne(a,n))};return{saveTracking:de,startTracking:et,restoreTracking:x,markVisited:M,unmarkVisited:it,neutralizeSubtree:C,neutralizePatchLinkage:function(e){m()&&S(e,t=>{let n=s(t);if(n===h.processingInstruction||n===h.comment&&O(ti,t.data)){let n=t===e?null:r(t);return n&&(_(ee(),{element:t}),a(n,t)),!1}if(n===h.element){let e=t,n=f(c(t));try{e.hasAttribute&&e.hasAttribute(`patchsrc`)&&e.removeAttribute(`patchsrc`),e.hasAttribute&&e.hasAttribute(`for`)&&d(`for`,n)&&e.removeAttribute(`for`)}catch(e){}}return!0})},collectLiveNodes:w,observeMirrorTargets:T,neutralizeMirrorCopies:E,sanitizeUnvisitedNodes:function(e,t){let n=v,r=null,i=()=>(r||(r=ae(),g(t,e=>{oe(r,e)})),r);for(let t=0;;t++){let r=w(e),a=[e],o=!1;if(g(r,e=>{s(e)===h.documentFragment?_(a,e):!o&&!se(n,e)&&(o=se(i(),e))}),!o)return;if(t>=8)throw k(j);g(a,(t,n)=>{at(t,n>0,e,i())})}},neutralizeDiscarded:rt,failClosed:A}}let ci=d(M({},[`style`,`script`,`xmp`,`iframe`,`noembed`,`noframes`,`plaintext`,`noscript`])),li=d(M({},[`textarea`,`title`])),ui=d(M({},[`area`,`base`,`basefont`,`bgsound`,`br`,`col`,`embed`,`frame`,`hr`,`img`,`input`,`keygen`,`link`,`meta`,`param`,`source`,`track`,`wbr`])),di=function(){return typeof window>`u`?null:window},ea=function(e,t){if(typeof e!=`object`||typeof e.createPolicy!=`function`)return null;let n=null,r=`data-tt-policy-suffix`;t&&t.hasAttribute(r)&&(n=t.getAttribute(r));let i=`dompurify`+(n?`#`+n:``);try{return e.createPolicy(i,{createHTML(e){return e},createScriptURL(e){return e}})}catch(e){return console.warn(`TrustedTypes policy `+i+` could not be created.`),null}},ta=function(){return{afterSanitizeAttributes:[],afterSanitizeElements:[],afterSanitizeShadowDOM:[],beforeSanitizeAttributes:[],beforeSanitizeElements:[],beforeSanitizeShadowDOM:[],uponSanitizeAttribute:[],uponSanitizeElement:[],uponSanitizeShadowNode:[]}},P=function(e,t,n,r){return E(e,t)&&v(e[t])?M(r.base?ot(r.base):{},e[t],r.transform):n},na=function(e,t,n){let r=E(e,t)?e[t]:void 0;return r&&typeof r==`object`?at(r):n};function ra(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:di(),t=e=>ra(e);if(t.version=`3.5.2`,t.removed=[],!e||!e.document||e.document.nodeType!==h.document||!e.Element)return t.isSupported=!1,t;let n=e.document,r=n,i=e.HTMLTemplateElement,a=e.Node,o=e.Element,s=e.NodeFilter,c=e.DOMParser,l=e.MutationObserver,u=e.trustedTypes,m=o.prototype,ee=N(m,`removeChild`),ce=N(m,`removeAttributeNode`),le=N(m,`nextSibling`),ue=N(m,`closest`),y=N(m,`childNodes`),C=N(m,`parentNode`),nt=N(m,`shadowRoot`),w=N(m,`attributes`),T=a&&a.prototype?N(a.prototype,`nodeType`):null,D=a&&a.prototype?N(a.prototype,`nodeName`):null,rt=a&&a.prototype?N(a.prototype,`ownerDocument`):null,A=function(e){return T?T(e):e.nodeType},j=function(e){return D?D(e):e.nodeName},it=r.currentScript,ti=it&&D&&b(D(it))===`script`?it:null,ia=ct(m,`namespaceURI`),aa=function(e){return ia?ia(e):e.namespaceURI},oa=function(e){return A(e)===h.element?w(e):null};if(typeof i==`function`){let e=n.createElement(`template`);e.content&&e.content.ownerDocument&&(n=e.content.ownerDocument)}let F,I=``,sa,ca=!1,la=0,ua=function(){if(la>0)throw k(`A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.`)},da=function(e,t){ua(),la++;try{return F[e](t)}finally{la--}},eo=function(e){return da(`createHTML`,e)},to=function(e){return da(`createScriptURL`,e)},no=function(e){return F&&dc?eo(e):e},ro=function(){return ca||(sa=ea(u,ti),ca=!0),sa},io=n,ao=io.implementation,oo=io.createNodeIterator,so=io.createDocumentFragment,co=io.getElementsByTagName,lo=r.importNode,L=ta();t.isSupported=!!ao&&typeof ao.createDocument==`function`;let uo=un,es=dn,ts=er,ns=ar,rs=or,is=cr,as=lr,os=dr,ss=sr,R=null,cs=M({},[...ut,...dt,...en,...nn,...an]),z=null,ls=M({},[...on,...sn,...cn,...ln]),B=null,us=null,ds=null,ec=null,tc=null,nc=!0,rc=!0,ic=!1,ac=!0,V=!1,H=!0,U=!1,oc=!1,sc=null,cc=null,lc=!1,W=!1,uc=!1,dc=!1,el=!0,tl=!1,nl=`user-content-`,rl=!0,il=!1,G=null,al=!1,K=null,ol=M({},/* @__PURE__ */ `annotation-xml.audio.colgroup.desc.foreignobject.head.iframe.math.mi.mn.mo.ms.mtext.noembed.noframes.noscript.plaintext.script.selectedcontent.style.svg.template.thead.title.video.xmp`.split(`.`)),sl=null,cl=M({},[`audio`,`video`,`img`,`source`,`image`,`track`]),ll=null,ul=M({},[`alt`,`class`,`for`,`id`,`label`,`name`,`pattern`,`placeholder`,`role`,`summary`,`title`,`value`,`style`,`xmlns`]),dl=`http://www.w3.org/1998/Math/MathML`,eu=`http://www.w3.org/2000/svg`,q=`http://www.w3.org/1999/xhtml`,tu=q,nu=null,ru=M({},[dl,eu,q],de),iu=d(M({},[`mi`,`mo`,`mn`,`ms`,`mtext`])),au=null,ou=d(M({},[`annotation-xml`])),su=null,cu=d(p(null)),lu=M({},[`title`,`style`,`font`,`a`,`script`]),J=null,uu=[`application/xhtml+xml`,`text/html`],Y=null,du=null,ed=null,td=n.createElement(`form`),nd=function(e){return e instanceof RegExp||e instanceof Function},rd=function(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};e&&typeof e==`object`||(e={}),e=at(e),J=uu.indexOf(e.PARSER_MEDIA_TYPE)===-1?`text/html`:e.PARSER_MEDIA_TYPE,Y=J===`application/xhtml+xml`?de:b,R=P(e,`ALLOWED_TAGS`,cs,{transform:Y}),z=P(e,`ALLOWED_ATTR`,ls,{transform:Y}),nu=P(e,`ALLOWED_NAMESPACES`,ru,{transform:de}),ll=P(e,`ADD_URI_SAFE_ATTR`,ul,{transform:Y,base:ul}),sl=P(e,`ADD_DATA_URI_TAGS`,cl,{transform:Y,base:cl}),K=P(e,`FORBID_CONTENTS`,ol,{transform:Y}),us=P(e,`FORBID_TAGS`,p(null),{transform:Y}),ds=P(e,`FORBID_ATTR`,p(null),{transform:Y}),al=E(e,`USE_PROFILES`)?e.USE_PROFILES&&typeof e.USE_PROFILES==`object`?at(e.USE_PROFILES):e.USE_PROFILES:!1,nc=e.ALLOW_ARIA_ATTR!==!1,rc=e.ALLOW_DATA_ATTR!==!1,ic=e.ALLOW_UNKNOWN_PROTOCOLS||!1,ac=e.ALLOW_SELF_CLOSE_IN_ATTR!==!1,V=e.SAFE_FOR_TEMPLATES||!1,H=e.SAFE_FOR_XML!==!1,U=e.WHOLE_DOCUMENT||!1,W=e.RETURN_DOM||!1,uc=e.RETURN_DOM_FRAGMENT||!1,dc=e.RETURN_TRUSTED_TYPE||!1,lc=e.FORCE_BODY||!1,el=e.SANITIZE_DOM!==!1,tl=e.SANITIZE_NAMED_PROPS||!1,rl=e.KEEP_CONTENT!==!1,il=e.IN_PLACE||!1,ss=lt(e.ALLOWED_URI_REGEXP)?e.ALLOWED_URI_REGEXP:sr,tu=typeof e.NAMESPACE==`string`?e.NAMESPACE:q,au=na(e,`MATHML_TEXT_INTEGRATION_POINTS`,iu),su=na(e,`HTML_INTEGRATION_POINTS`,ou);let t=na(e,`CUSTOM_ELEMENT_HANDLING`,cu);if(B=p(null),E(t,`tagNameCheck`)&&nd(t.tagNameCheck)&&(B.tagNameCheck=t.tagNameCheck),E(t,`attributeNameCheck`)&&nd(t.attributeNameCheck)&&(B.attributeNameCheck=t.attributeNameCheck),E(t,`allowCustomizedBuiltInElements`)&&typeof t.allowCustomizedBuiltInElements==`boolean`&&(B.allowCustomizedBuiltInElements=t.allowCustomizedBuiltInElements),f(B),V&&(rc=!1),uc&&(W=!0),al&&((E(e,`ALLOWED_TAGS`)||E(e,`ALLOWED_ATTR`))&&typeof console<`u`&&typeof console.warn==`function`&&console.warn(`DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together.`),R=M({},an),z=p(null),al.html===!0&&(M(R,ut),M(z,on)),al.svg===!0&&(M(R,dt),M(z,sn),M(z,ln)),al.svgFilters===!0&&(M(R,en),M(z,sn),M(z,ln)),al.mathMl===!0&&(M(R,nn),M(z,cn),M(z,ln))),ec=null,tc=null,E(e,`ADD_TAGS`)&&(typeof e.ADD_TAGS==`function`?ec=e.ADD_TAGS:v(e.ADD_TAGS)&&(R===cs&&(R=ot(R)),M(R,e.ADD_TAGS,Y))),E(e,`ADD_ATTR`)&&(typeof e.ADD_ATTR==`function`?tc=e.ADD_ATTR:v(e.ADD_ATTR)&&(z===ls&&(z=ot(z)),M(z,e.ADD_ATTR,Y))),E(e,`ADD_FORBID_CONTENTS`)&&v(e.ADD_FORBID_CONTENTS)&&(K===ol&&(K=ot(K)),M(K,e.ADD_FORBID_CONTENTS,Y)),rl&&(R[`#text`]=!0),U&&M(R,[`html`,`head`,`body`]),R.table&&(R.tbody=!0,delete us.tbody),e.TRUSTED_TYPES_POLICY){if(typeof e.TRUSTED_TYPES_POLICY.createHTML!=`function`)throw k(`TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.`);if(typeof e.TRUSTED_TYPES_POLICY.createScriptURL!=`function`)throw k(`TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.`);let t=F;F=e.TRUSTED_TYPES_POLICY;try{I=eo(``)}catch(e){throw F=t,e}}else e.TRUSTED_TYPES_POLICY===null?(F=void 0,I=``):(F===void 0&&(F=ro()),F&&typeof I==`string`&&(I=eo(``)));du=d(e)},id=M({},[...dt,...en,...tn]),ad=M({},[...nn,...rn]),od=function(e,t,n){return t===q?e===`svg`:t===dl?e===`svg`&&(n===`annotation-xml`||au[n]):!!id[e]},sd=function(e,t,n){return t===q?e===`math`:t===eu?e===`math`&&su[n]:!!ad[e]},cd=function(e,t,n){return t===eu&&!su[n]||t===dl&&!au[n]?!1:!ad[e]&&(lu[e]||!id[e])},ld=function(e){let t=aa(e),n=b(j(e)),r=C(e),i=tu,a=`template`;return r&&A(r)===h.element&&(i=aa(r),a=b(j(r))),nu[t]?t===eu?od(n,i,a):t===dl?sd(n,i,a):t===q?cd(n,i,a):J===`application/xhtml+xml`:!1},X=function(e){_(t.removed,{element:e}),Q.unmarkVisited(e);let n=e?C(e):null;if(!n)throw k(`a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place`);ee(n,e)},ud=function(e,t,n){try{ce(e,t)}catch(t){try{e.removeAttribute(n)}catch(e){}}},Z=function(e,n,r){if(!r)try{r=n.getAttributeNode(e)}catch(e){r=null}if(_(t.removed,{attribute:r||null,from:n}),r)ud(n,r,e);else try{n.removeAttribute(e)}catch(e){}if(e===`is`){if(W||uc)try{X(n)}catch(e){}else try{n.setAttribute(e,``)}catch(e){}}},dd=function(e,t){return H?e===`patchsrc`||e===`for`&&t!==`label`&&t!==`output`:!1},Q=si({getAttributes:w,getChildNodes:y,getParentNode:C,getShadowRoot:nt,removeChild:ee,MutationObserver:l,readNodeType:A,readNodeName:j,isDocumentFragment:e=>tp(e),stripAttributeNode:ud,isPatchLinkageAttribute:dd,transformCase:e=>Y(e),isAllowedAttribute:e=>!!z[Y(e)],isSafeForXml:()=>H,getRemoved:()=>t.removed,createNodeIterator:e=>nf(e),sanitizeNode(e,t){am(e,t)},runShadowNodeHooks(e){$(L.uponSanitizeShadowNode,e,null)}}),ef=function(e){let t=y(e)[0];t&&b(j(t))===`remove`&&X(t)},tf=function(e){let t=null,r=null;if(lc)e=`<remove></remove>`+e;else{let t=et(e,oi);r=t&&t[0]}J===`application/xhtml+xml`&&tu===q&&(e=`<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>`+e+`</body></html>`);let i=F?eo(e):e;if(tu===q)try{t=new c().parseFromString(i,J)}catch(e){}if(!t||!t.documentElement){t=ao.createDocument(tu,`template`,null);try{t.documentElement.innerHTML=i}catch(e){}}let a=t.body||t.documentElement;return lc&&ef(a),e&&r&&a.insertBefore(n.createTextNode(r),a.childNodes[0]||null),tu===q?co.call(t,U?`html`:`body`)[0]:U?t.documentElement:a},nf=function(e){let t=arguments.length>1&&arguments[1]!==void 0&&arguments[1],n=rt?rt(e):e.ownerDocument;return oo.call(n||e,e,(t?0:s.SHOW_ELEMENT)|s.SHOW_COMMENT|s.SHOW_TEXT|s.SHOW_PROCESSING_INSTRUCTION|s.SHOW_CDATA_SECTION,null)},rf=function(e){return e=x(e,uo,` `),e=x(e,es,` `),e=x(e,ts,` `)},af=function(e){var t;uf(e);let n=(t=e.querySelectorAll)==null?void 0:t.call(e,`template`);n&&g(n,e=>{tp(e.content)&&af(e.content)})},of=M({},[`caption`,`colgroup`,`col`,`thead`,`tbody`,`tfoot`,`tr`,`td`,`th`,`style`,`script`,`template`]),sf=function(e){var t;if(J===`application/xhtml+xml`)return;let n=(t=e.querySelectorAll)==null?void 0:t.call(e,`table,tbody,thead,tfoot,tr,colgroup`);n&&n.length!==0&&g(n,t=>{g(re(y(t)),n=>{let r=A(n);if(!(r===h.text?O(rr,n.data):r===h.element&&!of[b(j(n))]))return;let i=t;for(;i&&b(j(i))!==`table`;)i=i===e?null:C(i);let a=i&&i!==e?C(i):null;if(a)try{a.insertBefore(n,i)}catch(e){}})})},cf=function(e){var t;if(J===`application/xhtml+xml`)return!1;let n=(t=e.querySelectorAll)==null?void 0:t.call(e,`caption caption,caption col,caption colgroup,caption tbody,caption td,caption tfoot,caption th,caption thead,caption tr,td caption,td col,td colgroup,td tbody,td td,td tfoot,td th,td thead,td tr,th caption,th col,th colgroup,th tbody,th td,th tfoot,th th,th thead,th tr`);if(!n||n.length===0)return!1;let r=!1;return g(n,e=>{if(r)return;let t=C(e),n=t&&A(t)===h.element?ue(t,`table,caption,td,th`):null;n&&b(j(n))!==`table`&&(r=!0)}),r},lf=function(e,t){return S(e,`{`)!==-1&&S(t,`{`)!==-1||S(e,`}`)!==-1&&S(t,`}`)!==-1||S(e,`$`)!==-1&&S(t,`{`)!==-1||S(e,`<`)!==-1&&S(t,`%`)!==-1||S(e,`%`)!==-1&&S(t,`>`)!==-1},uf=function(e){sf(e),e.normalize();let t=nf(e,!0),n=null,r=[],i=``,a=``,o=t.nextNode();for(;o;){let e=o.data;if(O(ir,e)&&(e=x(e,ir,``),o.data=e),O(tr,e)&&(e=rf(e),o.data=e),e&&A(o)===h.text){let t=e[0],s=e.slice(-1);if(S(`{}%$<`,s)!==-1&&(i+=s,_(r,o)),S(`{}%>`,t)!==-1&&(a+=t),n){let t=n.data,r=t[t.length-1]+e[0];O(tr,r)&&(n.data=rf(t+e[0]))}n=o}o=t.nextNode()}lf(i,a)&&cf(e)&&g(r,e=>{e.data=x(e.data,nr,``)})},df=function(e){let t=D?D(e):null;return typeof t!=`string`||Y(t)!==`form`?!1:typeof e.nodeName!=`string`||typeof e.textContent!=`string`||typeof e.removeChild!=`function`||e.attributes!==w(e)||typeof e.removeAttribute!=`function`||typeof e.removeAttributeNode!=`function`||typeof e.getAttributeNode!=`function`||typeof e.setAttribute!=`function`||typeof e.namespaceURI!=`string`||typeof e.insertBefore!=`function`||typeof e.hasChildNodes!=`function`||e.nodeType!==T(e)||e.childNodes!==y(e)},ep=function(e){if(!T||typeof e!=`object`||!e)return null;try{let t=T(e);return typeof t==`number`?t:null}catch(e){return null}},tp=function(e){return ep(e)===h.documentFragment},np=function(e){return ep(e)!==null};function $(e,n,r){e.length!==0&&g(e,e=>{e.call(t,n,r,du)})}let rp=function(e,t){let n=!!ui[t],r=!!ci[t];return!n&&!r&&!li[t]||aa(e)!==q?!1:n?e.hasChildNodes():np(e.firstElementChild)?!0:r&&typeof e.textContent==`string`&&O(ei,e.textContent)},ip=function(e,t,n,r){return!!(H&&n===h.element&&(t!==`body`||C(e)!==r)&&e.hasChildNodes()&&!np(e.firstElementChild)&&O(ei,e.textContent)&&O(ei,e.innerHTML)||H&&n===h.element&&rp(e,t)||n===h.processingInstruction||H&&n===h.comment&&O(ni,e.data))},ap=function(e,t){return e instanceof RegExp?O(e,t):e instanceof Function&&!!e(t,...[...arguments].slice(2))},op=function(e,t,n){if(!us[t]&&em(t)&&ap(B.tagNameCheck,t))return!1;if(rl&&!K[t]&&!K[b(t)]){let t=C(e),r=y(e);if(r&&t&&e!==n){let n=r.length;for(let i=n-1;i>=0;--i)t.insertBefore(r[i],le(e))}}return X(e),!0},sp=function(e,t,n,r){return e.length===0?t:t===n||t===r?ot(t):t},cp=function(e,t){return e===t||C(e)!==null?!1:(il&&Q.neutralizeSubtree(e),Q.unmarkVisited(e),!0)},lp=function(e,n){if(Q.markVisited(e),$(L.beforeSanitizeElements,e,null),cp(e,n))return!0;if(df(e))return X(e),!0;let r=Y(j(e)),i=A(e);if(R=sp(L.uponSanitizeElement,R,cs,sc),$(L.uponSanitizeElement,e,{tagName:r,allowedTags:R}),cp(e,n))return!0;if(ip(e,r,i,n))return X(e),!0;if((us[r]||!R[r]&&!(ec&&ec(r)))&&op(e,r,n))return!0;if(i===h.element&&!ld(e)||(r===`noscript`||r===`noembed`||r===`noframes`)&&O(ri,e.innerHTML))return X(e),!0;if(V&&i===h.text){let n=e.textContent,r=rf(n);n!==r&&(_(t.removed,{element:e.cloneNode()}),e.textContent=r)}return $(L.afterSanitizeElements,e,null),cp(e,n)},up=function(e,t,r){if(ds[t]||dd(t,e)||el&&(t===`id`||t===`name`)&&(r in n||r in td))return!1;if(rc&&O(ns,t)||nc&&O(rs,t))return!0;if(!(z[t]||tc&&tc(t,e)))return em(e)&&ap(B.tagNameCheck,e)&&ap(B.attributeNameCheck,t,e)||t===`is`&&B.allowCustomizedBuiltInElements&&ap(B.tagNameCheck,r);if(ll[t])return!0;let i=x(r,as,``);return O(ss,i)||(t===`src`||t===`xlink:href`||t===`href`)&&e!==`script`&&S(r,`data:`)===0&&sl[e]||ic&&!O(is,i)?!0:!r},dp=M({},[`annotation-xml`,`color-profile`,`font-face`,`font-face-format`,`font-face-name`,`font-face-src`,`font-face-uri`,`missing-glyph`]),em=function(e){return!dp[b(e)]&&O(os,e)},tm=function(e,t,n,r){if(F&&typeof u==`object`&&typeof u.getAttributeType==`function`&&!n)switch(u.getAttributeType(e,t)){case`TrustedHTML`:return eo(r);case`TrustedScriptURL`:return to(r)}return r},nm=function(e,t,n,r){try{return n?e.setAttributeNS(n,t,r):e.setAttribute(t,r),!df(e)||(X(e),!1)}catch(n){return Z(t,e),!1}},rm=function(e,t){return H&&O(ai,t)?!0:b(e)===`attributename`&&S(t,`href`)!==-1},im=function(e,n){if($(L.beforeSanitizeAttributes,e,null),cp(e,n))return;let r=oa(e);if(!r||df(e))return;z=sp(L.uponSanitizeAttribute,z,ls,cc);let i={attrName:``,attrValue:``,keepAttr:!0,allowedAttributes:z,forceKeepAttr:void 0},a=r.length,o=Y(j(e));for(;a--;){let n=r[a];if(!n)continue;let s=n.name,c=n.namespaceURI,l=n.value,u=Y(s),d=l,f=s===`value`?d:tt(d),p=!1;i.attrName=u,i.attrValue=f,i.keepAttr=!0,i.forceKeepAttr=void 0,$(L.uponSanitizeAttribute,e,i),f=i.attrValue,tl&&(u===`id`||u===`name`)&&S(f,nl)!==0&&(Z(s,e,n),f=nl+f,p=!0),rm(s,f)?Z(s,e,n):i.forceKeepAttr||(i.keepAttr?!ac&&O(ii,f)?Z(s,e,n):(V&&(f=rf(f)),up(o,u,f)?(f=tm(o,u,c,f))!==d&&nm(e,s,c,f)&&p&&ne(t.removed):Z(s,e,n)):Z(s,e,n))}$(L.afterSanitizeAttributes,e,null),cp(e,n)},am=function(e,t){lp(e,t),im(e,t),tp(e.content)&&cm(e.content)},om=function(e){var t;if(!R.selectedcontent&&!ec)return;let n=(t=e.querySelectorAll)==null?void 0:t.call(e,`selectedcontent`);n&&n.length!==0&&g(re(n),e=>{let t=nf(e),n=t.nextNode();for(;n=t.nextNode();)am(n,e)})},sm=function(e){return G!==null&&se(G,e)},cm=function(e){G&&oe(G,e);let t=null,n=nf(e);for($(L.beforeSanitizeShadowDOM,e,null);t=n.nextNode();)if($(L.uponSanitizeShadowNode,t,null),am(t,e),A(t)===h.element){let e=nt(t);tp(e)&&!sm(e)&&(lm(e),cm(e))}om(e),V&&uf(e),$(L.afterSanitizeShadowDOM,e,null)},lm=function(e){let t=[{node:e,shadow:null}];for(;t.length>0;){let e=t.pop();if(e.shadow){sm(e.shadow)||cm(e.shadow);continue}let n=e.node,r=A(n)===h.element,i=y(n);if(i)for(let e=i.length-1;e>=0;--e)t.push({node:i[e],shadow:null});if(r){let e=D?D(n):null;if(typeof e==`string`&&Y(e)===`template`){let e=n.content;tp(e)&&t.push({node:e,shadow:null})}}if(r){let e=nt(n);tp(e)&&t.push({node:null,shadow:e},{node:e,shadow:null})}}},um=function(e){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=null,a=null,o=null,s=null;if(e||(e=``),typeof e!=`string`&&!np(e)&&typeof(e=st(e))!=`string`)throw k(`dirty is not a string, aborting`);if(!t.isSupported)return e;oc?(R=sc,z=cc):rd(n),ed=du,t.removed=[];let c=il&&typeof e!=`string`&&np(e),l=[],u=Q.saveTracking();if(G=np(e)?ae():null,c){Q.neutralizePatchLinkage(e),l=Q.collectLiveNodes(e);let t=j(e);if(typeof t==`string`){let n=Y(t);if(!R[n]||us[n])throw Q.failClosed(e,l),k(`root node is forbidden and cannot be sanitized in-place`)}if(df(e))throw Q.failClosed(e,l),k(`root node is clobbered and cannot be sanitized in-place`);Q.startTracking()}else if(np(e)){i=tf(`<!---->`);let t=i.ownerDocument;a=t.importNode(e,!0);let n=a.nodeType===h.element&&aa(a)===q;n&&t.body&&a.nodeName===`BODY`?(t.documentElement.replaceChild(a,t.body),i=a):n&&a.nodeName===`HTML`?(t.replaceChild(a,t.documentElement),i=a):i.appendChild(a),lm(i)}else{if(!W&&!V&&!U&&e.indexOf(`<`)===-1)return no(e);if(!(i=tf(e)))return W?null:dc?I:``}let d=c?e:i,f=null;try{c&&(f=Q.observeMirrorTargets(l),lm(e));let t=nf(d);for(;o=t.nextNode();)am(o,d);c?Q.sanitizeUnvisitedNodes(e,l):om(i)}catch(t){throw c&&Q.failClosed(e,l),t}finally{f&&Q.neutralizeMirrorCopies(f),Q.restoreTracking(u)}if(c){if(Q.neutralizeDiscarded(e,l))throw k(`a node selected for removal could not be safely returned; refusing to sanitize in place`);return V&&af(e),e}if(W){if(V&&af(i),uc)for(s=so.call(i.ownerDocument);i.firstChild;)s.appendChild(i.firstChild);else s=i;return(z.shadowroot||z.shadowrootmode)&&(s=lo.call(r,s,!0)),s}V&&uf(i);let p=U?i.outerHTML:i.innerHTML;return U&&R[`!doctype`]&&i.ownerDocument&&i.ownerDocument.doctype&&i.ownerDocument.doctype.name&&O(ur,i.ownerDocument.doctype.name)&&(p=`<!DOCTYPE `+i.ownerDocument.doctype.name+`>
`+p),no(p)};return t.sanitize=function(e){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},r=ed,i=R,a=z,o=t.removed,s=G;ed=null;try{return um(e,n)}finally{ed=r,G=s,r&&(oc||rd(r),R=i,z=a,t.removed=o)}},t.setConfig=function(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};rd(e),oc=!0,sc=R,cc=z},t.clearConfig=function(){du=null,oc=!1,sc=null,cc=null,F=sa,I=``},t.isValidAttribute=function(e,t,n){du||rd({});let r=Y(e),i=Y(t);return typeof n==`string`&&(rm(t,n)||!ac&&O(ii,n))?!1:up(r,i,n)},t.addHook=function(e,t){typeof t==`function`&&E(L,e)&&_(L[e],t)},t.removeHook=function(e,t){if(E(L,e)){if(t!==void 0){let n=te(L[e],t);return n===-1?void 0:ie(L[e],n,1)[0]}return ne(L[e])}},t.removeHooks=function(e){E(L,e)&&(L[e]=[])},t.removeAllHooks=function(){L=ta()},t}return ra()});
//# sourceMappingURL=purify.min.js.map
;
//BASIC API HELPER

const API_BASE = "https://imeneee.pythonanywhere.com";

function apiUrl(path) {
    const url = new URL(path, API_BASE);
    if (url.origin !== API_BASE || !url.pathname.startsWith("/api/")) {
        throw new Error("Invalid API destination.");
    }
    return url.href;
}

function apiHeaders() {
    const token = sessionStorage.getItem("jwt");
    return token
        ? {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
          }
        : { "Content-Type": "application/json" };
}

async function api(endpoint, opts = {}) {
    const url = apiUrl(endpoint);
    const options = { headers: apiHeaders(), ...opts };

    let res;
    try {
        res = await fetch(url, options);
    } catch (err) {
        console.error("Fetch failed:", { url, err });
        throw new Error(
            "Backend unreachable (PythonAnywhere app may be paused) or CORS/network error."
        );
    }

    // --- Handle 401 properly ---
    if (res.status === 401) {
        const hasToken = !!sessionStorage.getItem("jwt");

        // If the user was trying to LOGIN and got 401 => wrong credentials
        if (endpoint === "/api/login") {
            const text = await res.text();
            // backend sends {"message":"Invalid credentials"} but text() is fine
            throw new Error(text || "Invalid credentials");
        }

        // If we had a token and got 401 => session expired
        if (hasToken) {
            alert("Session expired. Please log in again.");
            handleLogout(false);
            openLogin();
            throw new Error("Unauthorized");
        }

        // No token + 401 => just unauthorized access attempt
        const text = await res.text();
        throw new Error(text || "Unauthorized");
    }

    if (!res.ok) {
        const text = await res.text();
        throw new Error(text || `HTTP ${res.status}`);
    }

    if (res.status === 204) return {};
    return res.json();
}


function qs(id) {
    return document.getElementById(id);
}

// --------------------------
// GLOBAL STATE
// --------------------------
const elements = {
    pages: {
        home: qs("homePage"),
        library: qs("libraryPage"),
        category: qs("categoryPage"),
        subcategory: qs("subcategoryPage"),
        noteView: qs("notePage"),
        highYield: qs("highYieldPage"),

        questionBank: qs("questionBankPage"),
        questionSession: qs("questionSessionPage"),
        questionResults: qs("questionResultsPage"),
        questionBankAdmin: qs("questionBankAdminPage"),
        questionEditor: qs("questionEditorPage"),

        admin: qs("adminDashboard"),
        adminNotes: qs("adminNotesPage"),
        addNote: qs("addNotePage"),
        tools: qs("Guide"),
        ia: qs("iaPage"),
        about: qs("aboutPage"),
        
    },
    subcategoriesGrid: qs("subcategoriesGrid"),
    notesContainer: qs("notesContainer"),
    adminNotesContainer: qs("adminNotesContainer"),
    noteTitle: qs("noteTitle"),
    noteBody: qs("noteBody"),
    noteMeta: qs("noteMeta"),
    loginForm: qs("loginForm"),
    loginModal: qs("loginModal"),
    loginBtn: qs("loginBtn"),
    userMenu: qs("userMenu"),
    noteForm: qs("noteForm"),
    noteFormTitle: qs("noteFormTitle"),
    noteFormCategory: qs("noteFormCategory"),
    noteFormSubcategory: qs("noteFormSubcategory"),
    noteFormContent: qs("noteFormContent"),
    publishedCount: qs("publishedCount"),
    draftsCount: qs("draftsCount"),
    deletedCount: qs("deletedCount"),
    totalViews: qs("totalViews"),
};

let currentUser = null;
let currentSubscription = {
    plan: "free",
    status: "inactive",
    expires_at: null,
};

let siteFeatures = {};

let currentCategoryId = null;
let categoriesTree = [];
let flatCategories = [];   // {id, name, parent_id, path}
let adminNoteCache = {};   // id -> note
let editingNoteId = null;  // null = create mode
let hasUnsavedChanges = false;

let navStack = []; // stores view names like "library", "category", "subcategory", "noteView"


let savedEditorSelectionRange = null;
let styledSectionCounter = 1;
let activeSectionNumberElement = null;

function saveEditorSelection() {
    const editor = elements.noteFormContent;
    const selection = window.getSelection();

    if (!editor || !selection.rangeCount) return;

    const range = selection.getRangeAt(0);

    if (editor.contains(range.commonAncestorContainer)) {
        savedEditorSelectionRange = range.cloneRange();
    }
}

function restoreEditorSelection() {
    const editor = elements.noteFormContent;
    const selection = window.getSelection();

    if (!editor || !savedEditorSelectionRange) return false;

    selection.removeAllRanges();
    selection.addRange(savedEditorSelectionRange);
    editor.focus();

    return true;
}
function initToolbarSelectionProtection() {
    const toolbar = document.querySelector(".editor-toolbar");
    if (!toolbar) return;

    toolbar.addEventListener("mousedown", (e) => {
        const target = e.target;

        // Let inputs/selects work normally
        if (
            target.tagName === "INPUT" ||
            target.tagName === "SELECT" ||
            target.tagName === "TEXTAREA" ||
            target.closest("input") ||
            target.closest("select") ||
            target.closest("textarea")
        ) {
            saveEditorSelection();
            return;
        }

        // Buttons should not steal focus from the editor
        if (target.closest("button")) {
            e.preventDefault();
            saveEditorSelection();
        }
    });
}

function pushView(name) {
  const last = navStack[navStack.length - 1];
  if (last !== name) navStack.push(name);
}

function goBack(fallback = "library") {
  // remove current view
  navStack.pop();

  // go to previous view
  const prev = navStack[navStack.length - 1] || fallback;

  if (prev === "library") showLibrary();
  else if (prev === "category") switchView("category");
  else if (prev === "subcategory") switchView("subcategory");
  else if (prev === "noteView") switchView("noteView");
  else showLibrary();
}

// --------------------------
// THEME
// --------------------------
function toggleTheme() {
    const body = document.body;
    const current = body.getAttribute("data-theme") || "light";
    const next = current === "dark" ? "light" : "dark";
    body.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
}

function initTheme() {
    const saved = localStorage.getItem("theme");
    if (saved) {
        document.body.setAttribute("data-theme", saved);
    } else if (window.matchMedia &&
        window.matchMedia("(prefers-color-scheme: dark)").matches) {
        document.body.setAttribute("data-theme", "dark");
    } else {
        document.body.setAttribute("data-theme", "light");
    }
}

// --------------------------
// AUTH
// --------------------------


function parseApiError(err) {
    try { return JSON.parse(err.message); }
    catch (_) { return {message: err.message || "Request failed."}; }
}
function installMfaUi() {
    const form = elements.loginForm;
    if (form && !qs("loginMfaBlock")) {
        const block = document.createElement("div");
        block.id = "loginMfaBlock";
        block.className = "form-group";
        block.hidden = true;
        block.innerHTML = '<label class="form-label" for="loginMfaCode">Authenticator or recovery code</label><input id="loginMfaCode" class="form-input" type="text" autocomplete="one-time-code" maxlength="80">';
        form.insertBefore(block, form.lastElementChild);
    }
    const hero = qs("adminDashboard")?.querySelector(".hero");
    if (hero && !qs("adminSecurityButton")) {
        const button = document.createElement("button");
        button.className = "btn btn-secondary";
        button.id = "adminSecurityButton";
        button.type = "button";
        button.textContent = "Account security";
        button.addEventListener("click", openMfaSettings);
        hero.appendChild(button);
    }
    if (!qs("adminMfaModal")) {
        const modal = document.createElement("div");
        modal.id = "adminMfaModal";
        modal.className = "modal";
        modal.innerHTML = `
          <div class="modal-content auth-modal-content" role="dialog" aria-modal="true" aria-labelledby="adminMfaTitle">
            <div class="modal-header"><h2 id="adminMfaTitle">Account security</h2>
            <button type="button" class="close-btn" id="adminMfaClose">×</button></div>
            <p id="adminMfaStatus">Loading…</p>
            <form id="adminMfaForm">
              <div class="form-group"><label class="form-label" for="adminMfaPassword">Current password</label>
              <input id="adminMfaPassword" type="password" class="form-input" autocomplete="current-password" maxlength="128" required></div>
              <div id="adminMfaSetupInstructions" hidden>
                <p>Add a time-based account named ClinicalRoots in your authenticator app using this setup key:</p>
                <p><code id="adminMfaKey" style="overflow-wrap:anywhere;user-select:all"></code></p>
                <p>Then enter the six-digit code. The key expires after 10 minutes.</p>
              </div>
              <div id="adminMfaCodeBlock" class="form-group" hidden>
                <label class="form-label" for="adminMfaCode">Authenticator or recovery code</label>
                <input id="adminMfaCode" class="form-input" type="text" autocomplete="one-time-code" maxlength="80">
              </div>
              <button type="submit" class="btn btn-primary" id="adminMfaSubmit">Continue</button>
              <p id="adminMfaError" role="alert"></p>
            </form>
            <div id="adminMfaRecovery" hidden>
              <p>Save these one-time recovery codes somewhere private before continuing. They will not be shown again.</p>
              <pre id="adminMfaCodes" style="user-select:all;white-space:pre-wrap"></pre>
              <button type="button" class="btn btn-primary" id="adminMfaDone">I've saved my recovery codes</button>
            </div>
          </div>`;
        document.body.appendChild(modal);
        qs("adminMfaClose").addEventListener("click", closeMfaSettings);
        qs("adminMfaForm").addEventListener("submit", submitMfaSettings);
        qs("adminMfaDone").addEventListener("click", () => { closeMfaSettings(true); handleLogout(false); openLogin(); });
    }
}
let mfaSettingsMode = "setup";
function closeMfaSettings(force = false) {
    if (!qs("adminMfaModal")) return;
    if (!force && !qs("adminMfaRecovery").hidden) return;
    qs("adminMfaModal").style.display = "none";
    qs("adminMfaPassword").value = "";
    qs("adminMfaCode").value = "";
    qs("adminMfaKey").textContent = "";
    qs("adminMfaCodes").textContent = "";
}
async function openMfaSettings() {
    if (!currentUser || currentUser.role !== "admin") return;
    installMfaUi();
    qs("adminMfaModal").style.display = "flex";
    qs("adminMfaForm").hidden = true;
    qs("adminMfaRecovery").hidden = true;
    qs("adminMfaClose").disabled = false;
    qs("adminMfaStatus").textContent = "Loading account security…";
    qs("adminMfaError").textContent = "";
    qs("adminMfaPassword").value = "";
    qs("adminMfaCode").value = "";
    qs("adminMfaKey").textContent = "";
    qs("adminMfaSetupInstructions").hidden = true;
    try {
        const state = await api("/api/admin/mfa/status");
        mfaSettingsMode = state.enabled ? "disable" : "setup";
        qs("adminMfaStatus").textContent = state.enabled ? "Two-factor authentication is enabled." : "Protect the admin account with an authenticator app.";
        qs("adminMfaCodeBlock").hidden = !state.enabled;
        qs("adminMfaSubmit").textContent = state.enabled ? "Disable two-factor authentication" : "Set up two-factor authentication";
        qs("adminMfaForm").hidden = false;
    } catch (err) {
        qs("adminMfaStatus").textContent = parseApiError(err).message;
    }
}
async function submitMfaSettings(event) {
    event.preventDefault();
    const button = qs("adminMfaSubmit");
    if (button.disabled) return;
    button.disabled = true;
    qs("adminMfaError").textContent = "";
    try {
        const password = qs("adminMfaPassword").value;
        const mfa_code = qs("adminMfaCode").value.trim();
        if (mfaSettingsMode === "disable" && !confirm("Disable two-factor authentication for this admin account?")) return;
        const result = await api("/api/admin/mfa/" + mfaSettingsMode, {
            method: "POST", body: JSON.stringify({password,mfa_code})
        });
        if (mfaSettingsMode === "setup") {
            qs("adminMfaKey").textContent = result.setup_key;
            qs("adminMfaSetupInstructions").hidden = false;
            qs("adminMfaCodeBlock").hidden = false;
            qs("adminMfaSubmit").textContent = "Enable two-factor authentication";
            mfaSettingsMode = "enable";
            qs("adminMfaCode").focus();
        } else if (mfaSettingsMode === "enable") {
            qs("adminMfaKey").textContent = "";
            qs("adminMfaPassword").value = "";
            qs("adminMfaCode").value = "";
            qs("adminMfaForm").hidden = true;
            qs("adminMfaStatus").textContent = "Two-factor authentication enabled.";
            qs("adminMfaCodes").textContent = result.recovery_codes.join("\n");
            qs("adminMfaRecovery").hidden = false;
            qs("adminMfaClose").disabled = true;
            sessionStorage.removeItem("jwt");
            sessionStorage.removeItem("user");
        } else {
            closeMfaSettings(true);
            handleLogout(false);
            alert("Two-factor authentication disabled. Please sign in again.");
            openLogin();
        }
    } catch (err) {
        qs("adminMfaError").textContent = parseApiError(err).message;
    } finally { button.disabled = false; }
}

async function handleLogin(e) {
    e.preventDefault();
    const email = qs("loginEmail").value;
    const password = qs("loginPassword").value;
    const mfa_code = qs("loginMfaCode")?.value.trim() || "";
    const submit = elements.loginForm?.querySelector("button[type=submit]");
    if (submit?.disabled) return;
    if (submit) submit.disabled = true;

    try {
        const data = await api("/api/login", {
            method: "POST",
            body: JSON.stringify({ email, password, mfa_code }),
        });

        if (!data.token) {
            alert(data.message || "Login failed");
            return;
        }

        sessionStorage.setItem("jwt", data.token);
        sessionStorage.setItem("user", JSON.stringify(data.user));
        currentUser = data.user;
        updateLoginUI();
        closeLogin();
        if (currentUser.role === "admin") showAdminDashboard();
        else showHome();
    } catch (err) {
        const error = parseApiError(err);
        if (error.code === "mfa_required") {
            const block = qs("loginMfaBlock");
            if (block) block.hidden = false;
            qs("loginMfaCode")?.focus();
        }
        alert(error.message || "Login failed. Please try again.");
    } finally {
        if (submit) submit.disabled = false;
    }
}
async function handleSignup(e) {

    e.preventDefault();


    const username =
        qs("signupUsername")
            .value
            .trim();


    const email =
        qs("signupEmail")
            .value
            .trim();


    const password =
        qs("signupPassword")
            .value;


    const confirmPassword =
        qs("signupPasswordConfirm")
            .value;


    if (
        password !==
        confirmPassword
    ) {

        alert(
            "Passwords do not match."
        );

        return;
    }


    if (
        password.length < 8
    ) {

        alert(
            "Password must be at least 8 characters."
        );

        return;
    }


    try {

        const data =
            await api(
                "/api/signup",
                {
                    method: "POST",

                    body:
                        JSON.stringify({
                            username,
                            email,
                            password,
                        }),
                }
            );


        sessionStorage.setItem(
            "jwt",
            data.token
        );


        sessionStorage.setItem(
            "user",
            JSON.stringify(
                data.user
            )
        );


        currentUser =
            data.user;


        updateLoginUI();


        closeSignup();


        alert(
            `Welcome to ClinicalRoots, ${data.user.username}!`
        );


        showHome();

    }

    catch (err) {

        alert(
            "Sign up error: "
            + err.message
        );

    }

}

function updateLoginUI() {
    const stored = sessionStorage.getItem("user");
    currentUser = stored ? JSON.parse(stored) : null;

    const authButtons = qs("authButtons");

    if (!authButtons || !elements.userMenu) {
        return;
    }

    if (!currentUser) {
        // Visitor
        authButtons.classList.remove("hidden");
        elements.userMenu.classList.add("hidden");

        document.body.classList.remove("admin-logged-in");
        document.body.classList.remove("user-logged-in");

        return;
    }

    // Any logged-in account
    authButtons.classList.add("hidden");
    elements.userMenu.classList.remove("hidden");

    document.body.classList.add("user-logged-in");

    // ONLY administrators get admin UI
    if (currentUser.role === "admin") {
        document.body.classList.add("admin-logged-in");
    } else {
        document.body.classList.remove("admin-logged-in");
    }
}

// ==========================================================
// SUBSCRIPTION / ACCESS HELPERS
// ==========================================================

function getCurrentPlan() {
    if (currentUser?.role === "admin") {
        return "premium";
    }

    return (
        currentSubscription?.plan ||
        currentUser?.subscription?.plan ||
        currentUser?.subscription_plan ||
        "free"
    ).toLowerCase();
}


function hasActiveSubscription() {
    if (currentUser?.role === "admin") {
        return true;
    }

    return (
        currentSubscription?.status === "active" ||
        currentUser?.subscription?.status === "active" ||
        currentUser?.subscription_status === "active"
    );
}


function canAccessLevel(accessLevel = "free") {
    if (currentUser?.role === "admin") {
        return true;
    }

    const required = String(accessLevel || "free").toLowerCase();

    if (required === "free") {
        return true;
    }

    if (!currentUser || !hasActiveSubscription()) {
        return false;
    }

    const currentPlan = getCurrentPlan();

    if (required === "standard") {
        return currentPlan === "standard" || currentPlan === "premium";
    }

    if (required === "premium") {
        return currentPlan === "premium";
    }

    return false;
}


function accessLabel(accessLevel = "free") {
    const level = String(accessLevel || "free").toLowerCase();

    if (level === "premium") return "Premium";
    if (level === "standard") return "Standard";

    return "Free";
}


function accessIcon(accessLevel = "free") {
    return canAccessLevel(accessLevel)
        ? ""
        : `<i class="fas fa-lock"></i>`;
}

async function refreshCurrentUser() {
    const token = sessionStorage.getItem("jwt");

    if (!token) {
        currentUser = null;

        currentSubscription = {
            plan: "free",
            status: "inactive",
            expires_at: null,
        };

        return null;
    }

    try {
        const data = await api("/api/me");

        currentUser = data.user || data;

        currentSubscription =
            data.subscription ||
            currentUser.subscription || {
                plan: currentUser.subscription_plan || "free",
                status: currentUser.subscription_status || "inactive",
                expires_at: currentUser.subscription_expires_at || null,
            };

        sessionStorage.setItem(
            "user",
            JSON.stringify(currentUser)
        );

        updateLoginUI();

        return currentUser;

    } catch (err) {
        console.error("Could not refresh account:", err);
        return null;
    }
}

async function loadSiteFeatures() {
    try {
        const data = await api("/api/site-features");

        if (Array.isArray(data)) {
            siteFeatures = {};

            data.forEach(feature => {
                siteFeatures[feature.feature_key] = feature;
            });
        } else {
            siteFeatures = data || {};
        }

    } catch (err) {
        console.error("Could not load site features:", err);
        siteFeatures = {};
    }
}


function getFeatureStatus(featureKey) {
    const feature = siteFeatures[featureKey];

    if (!feature) {
        return "coming_soon";
    }

    if (typeof feature === "string") {
        return feature;
    }

    return feature.status || "coming_soon";
}


function isFeatureAvailable(featureKey) {
    if (currentUser?.role === "admin") {
        return true;
    }

    return getFeatureStatus(featureKey) === "available";
}

// ==========================================================
// SUBSCRIPTION ACCESS
// ==========================================================

function getCurrentPlan() {
    if (currentUser?.role === "admin") {
        return "premium";
    }

    return (
        currentSubscription?.plan ||
        currentUser?.subscription?.plan ||
        currentUser?.subscription_plan ||
        "free"
    ).toLowerCase();
}


function hasActiveSubscription() {
    if (currentUser?.role === "admin") {
        return true;
    }

    return (
        currentSubscription?.status === "active" ||
        currentUser?.subscription?.status === "active" ||
        currentUser?.subscription_status === "active"
    );
}


function canAccessLevel(accessLevel = "free") {
    if (currentUser?.role === "admin") {
        return true;
    }

    const required =
        String(accessLevel || "free").toLowerCase();

    // Everyone can access free content
    if (required === "free") {
        return true;
    }

    // Paid content requires an account + active subscription
    if (!currentUser || !hasActiveSubscription()) {
        return false;
    }

    const plan = getCurrentPlan();

    if (required === "standard") {
        return plan === "standard" || plan === "premium";
    }

    if (required === "premium") {
        return plan === "premium";
    }

    return false;
}


function accessLabel(accessLevel = "free") {
    const level =
        String(accessLevel || "free").toLowerCase();

    if (level === "premium") {
        return "Premium";
    }

    if (level === "standard") {
        return "Standard";
    }

    return "Free";
}

function handleLogout(showAlert = true) {
    sessionStorage.removeItem("jwt");
    sessionStorage.removeItem("user");
    currentUser = null;
    updateLoginUI();
    hideUserMenu();
    showHome();
    if (showAlert) alert("Logged out.");
}

function openLogin() {
    if (elements.loginModal) {
        elements.loginModal.style.display = "flex";
    }
}


function closeLogin() {
    if (elements.loginModal) {
        elements.loginModal.style.display = "none";
        if (qs("loginPassword")) qs("loginPassword").value = "";
        if (qs("loginMfaCode")) qs("loginMfaCode").value = "";
        if (qs("loginMfaBlock")) qs("loginMfaBlock").hidden = true;
    }
}

function showSignup() {
    const modal = qs("signupModal");

    if (modal) {
        modal.style.display = "flex";
    }
}


function closeSignup() {
    const modal = qs("signupModal");

    if (modal) {
        modal.style.display = "none";
    }
}


function switchLoginToSignup() {
    closeLogin();
    showSignup();
}


function switchSignupToLogin() {
    closeSignup();
    openLogin();
}


function toggleUserMenu() {
    const dd = qs("userDropdownContent");
    if (!dd) return;

    dd.style.display =
        dd.style.display === "block" ? "none" : "block";
}

function toggleStudentUserMenu() {

    const dd =
        qs("studentUserDropdownContent");

    if (!dd) return;

    dd.style.display =
        dd.style.display === "block"
            ? "none"
            : "block";
}

function hideUserMenu() {
    const dd = qs("userDropdownContent");
    if (dd) {
        dd.style.display = "none";
    }
}

// --------------------------
// CATEGORY FETCH & HELPERS
// --------------------------
async function fetchCategoriesTree() {
    const tree = await api("/api/categories/tree");
    categoriesTree = tree;

    flatCategories = [];
    function walk(nodes, parentPath = "") {
        for (const n of nodes) {
            const path = parentPath ? `${parentPath} :: ${n.name}` : n.name;
            flatCategories.push({
                id: n.id,
                name: n.name,
                parent_id: n.parent_id,
                path,
            });
            if (n.children && n.children.length) {
                walk(n.children, path);
            }
        }
    }
    walk(tree);

    return tree;
}

function getCategoryById(id) {
    return flatCategories.find((c) => c.id === id);
}

function getRootForCategory(catId) {
    let current = getCategoryById(catId);
    if (!current) return null;
    while (current.parent_id) {
        current = getCategoryById(current.parent_id);
    }
    return current;
}

function getDescendantsOf(rootId) {
    const root = getCategoryById(rootId);
    if (!root) return [];
    const prefix = root.path + " :: ";
    return flatCategories.filter(
        (c) => c.id !== rootId && c.path.startsWith(prefix)
    );
}

// --------------------------
// PUBLIC CATEGORY / NOTES VIEW
// --------------------------

// ONLY renders into Library page (#subcategoriesGrid)
// does NOT touch the big 3 boxes on the Home page anymore
async function fetchAndRenderTopCategories() {
    if (!flatCategories.length) {
        await fetchCategoriesTree();
    }

    const grid = document.getElementById("subcategoriesGrid");
    if (!grid) return;

    grid.innerHTML = "";

    const tops = flatCategories.filter((c) => !c.parent_id);
    tops.forEach((c) => {
        const div = document.createElement("div");
        div.className = "subcategory-card category-card";
        div.style.cursor = "pointer";
        div.onclick = () => openCategoryById(c.id);
        div.innerHTML = `<h4>${escapeHtml(c.name)}</h4>`;
        grid.appendChild(div);
    });
}

async function openCategoryById(catId) {
    if (!flatCategories.length) {
        await fetchCategoriesTree();
    }

    currentCategoryId = catId;

    const cat = getCategoryById(catId);
    const parentId = cat ? cat.parent_id : null;

    const children = flatCategories.filter((c) => c.parent_id === catId);

    let notes = [];

    try {
        notes = await api(`/api/notes?category=${catId}`);
    } catch (err) {
        console.error("Error fetching notes:", err);
        notes = [];
    }

    const hasChildren = children.length > 0;
    const hasNotes = notes.length > 0;
    const isEmpty = !hasChildren && !hasNotes;

    // =====================================================
    // CASE 1: CATEGORY HAS CHILDREN
    // Show only: Add subcategory
    // Do NOT show add note here
    // =====================================================
    if (hasChildren) {
        switchView("category");

        const categoryBackBtn = document.querySelector("#categoryPage .back-btn");

        if (categoryBackBtn) {
            categoryBackBtn.onclick = () => {
                if (parentId) openCategoryById(parentId);
                else showLibrary();
            };

            categoryBackBtn.textContent = parentId
                ? "← Back"
                : "← Back to Library";
        }

        const header = qs("categoryTitle");
        const desc = qs("categoryDescription");

        if (header) {
            header.textContent = cat ? cat.name : "Category";
        }

        if (desc) {
            desc.textContent = cat
                ? cat.path.replaceAll(" :: ", " | ")
                : "";
        }

        const subcontainer = qs("subcategoriesContainer");

        if (subcontainer) {
            subcontainer.innerHTML = "";
        }

        // Admin button: only add subcategory
        if (currentUser && currentUser.role === "admin" && cat && subcontainer) {
            const btnWrap = document.createElement("div");
            btnWrap.className = "admin-category-action-row single-action";

            const btn = document.createElement("button");
            btn.className = "btn btn-success admin-choice-btn";
            btn.textContent = `+ Add subcategory under "${cat.name}"`;
            btn.onclick = () => promptAddSubcategory(catId);

            btnWrap.appendChild(btn);
            subcontainer.appendChild(btnWrap);
        }

        // Render child subcategories
        if (subcontainer) {
            children.forEach((ch) => {
                const card = document.createElement("div");
                card.className = "subcategory-card";
                card.onclick = () => openCategoryById(ch.id);

                let adminControlsHtml = "";

                if (currentUser && currentUser.role === "admin") {
                    const isRoot = !ch.parent_id;

                    if (!isRoot) {
                        adminControlsHtml = `
                            <div class="admin-controls">
                                <button
                                    class="admin-btn edit"
                                    title="Rename"
                                    onclick="event.stopPropagation(); promptRenameCategory(${ch.id})"
                                >
                                    <i class="fas fa-pen"></i>
                                </button>

                                <button
                                    class="admin-btn delete"
                                    title="Delete"
                                    onclick="event.stopPropagation(); promptDeleteCategory(${ch.id})"
                                >
                                    <i class="fas fa-trash"></i>
                                </button>
                            </div>
                        `;
                    }
                }

                card.innerHTML = `
                    ${adminControlsHtml}
                    <h4>${escapeHtml(ch.name)}</h4>
                `;

                subcontainer.appendChild(card);
            });
        }

        return;
    }

    // =====================================================
    // CASE 2: EMPTY CATEGORY
    // Show both buttons:
    // Add subcategory + Add note
    // =====================================================
    if (isEmpty) {
        switchView("subcategory");
    
        const subcategoryBackBtn = qs("subcategoryBackBtn");
    
        if (subcategoryBackBtn) {
            subcategoryBackBtn.onclick = () => {
                if (parentId) openCategoryById(parentId);
                else showLibrary();
            };
    
            subcategoryBackBtn.textContent = parentId
                ? "← Back"
                : "← Back to Library";
        }
    
        const subTitle = qs("subcategoryTitle");
        const subDesc = qs("subcategoryDescription");
    
        if (subTitle) {
            subTitle.textContent = cat ? cat.name : "Subcategory";
        }
    
        if (subDesc) {
            subDesc.textContent = cat
                ? cat.path.replaceAll(" :: ", " | ")
                : "";
        }
    
        const notesContainer = qs("notesContainer");
    
        if (notesContainer) {
            notesContainer.innerHTML = "";
    
            if (currentUser && currentUser.role === "admin" && cat) {
                const choiceWrap = document.createElement("div");
                choiceWrap.className = "admin-category-action-row two-actions";
    
                const addSubBtn = document.createElement("button");
                addSubBtn.type = "button";
                addSubBtn.className = "btn btn-success admin-choice-btn";
                addSubBtn.textContent = `+ Add subcategory under "${cat.name}"`;
    
                addSubBtn.addEventListener("click", async () => {
                    await promptAddSubcategory(catId);
                });
    
                const addNoteBtn = document.createElement("button");
                addNoteBtn.type = "button";
                addNoteBtn.className = "btn btn-primary admin-choice-btn";
                addNoteBtn.textContent = `+ Add note in "${cat.name}"`;
    
                addNoteBtn.addEventListener("click", () => {
                    showAddNote(catId);
                });
    
                choiceWrap.appendChild(addSubBtn);
                choiceWrap.appendChild(addNoteBtn);
    
                notesContainer.appendChild(choiceWrap);
            }
    
            const emptyState = document.createElement("div");
            emptyState.className = "empty-state";
            emptyState.innerHTML = `
                <div class="empty-state-icon">📝</div>
                <p>This category is empty.</p>
                <p style="font-size: 0.9rem; opacity: 0.8;">
                    Add notes directly, or create subcategories to organize it further.
                </p>
            `;
    
            notesContainer.appendChild(emptyState);
        }
    
        return;
    }

    // =====================================================
    // CASE 3: CATEGORY HAS NOTES
    // Show only: Add note
    // Do NOT show add subcategory here
    // =====================================================
    switchView("subcategory");

    const subcategoryBackBtn = qs("subcategoryBackBtn");

    if (subcategoryBackBtn) {
        subcategoryBackBtn.onclick = () => {
            if (parentId) openCategoryById(parentId);
            else showLibrary();
        };

        subcategoryBackBtn.textContent = parentId
            ? "← Back"
            : "← Back to Library";
    }

    const subTitle = qs("subcategoryTitle");
    const subDesc = qs("subcategoryDescription");

    if (subTitle) {
        subTitle.textContent = cat ? cat.name : "Subcategory";
    }

    if (subDesc) {
        subDesc.textContent = cat
            ? cat.path.replaceAll(" :: ", " | ")
            : "";
    }

    const notesContainer = qs("notesContainer");

    if (notesContainer) {
        notesContainer.innerHTML = "";
    }

    // Admin button: only add note
    if (currentUser && currentUser.role === "admin" && cat && notesContainer) {
        const btnWrap = document.createElement("div");
        btnWrap.className = "admin-category-action-row single-action";

        const btn = document.createElement("button");
        btn.className = "btn btn-primary admin-choice-btn";
        btn.textContent = `+ Add note in "${cat.name}"`;
        btn.onclick = () => showAddNote(catId);

        btnWrap.appendChild(btn);
        notesContainer.appendChild(btnWrap);
    }

    // Render notes
    if (notesContainer) {
        notes.forEach((n, index) => {
            const card = document.createElement("div");
            card.className = "note-item";
            card.dataset.noteId = n.id;

            const isAdmin = currentUser && currentUser.role === "admin";
            card.draggable = isAdmin;

            card.onclick = () => showNoteView(n.id);

            const orderControlsHtml = isAdmin
                ? `
                    <div class="note-order-controls">
                        <button
                            class="note-order-btn"
                            title="Move note up"
                            ${index === 0 ? "disabled" : ""}
                            onclick="event.stopPropagation(); moveNoteOrder(${n.id}, 'up')"
                        >
                            ⌃
                        </button>

                        <button
                            class="note-order-btn"
                            title="Move note down"
                            ${index === notes.length - 1 ? "disabled" : ""}
                            onclick="event.stopPropagation(); moveNoteOrder(${n.id}, 'down')"
                        >
                            ⌄
                        </button>
                    </div>
                `
                : "";

            const noteAccess = ["free", "standard", "premium"].includes(n.access_level) ? n.access_level : "standard";
            const noteLocked = !canAccessLevel(noteAccess);
            
            card.classList.toggle("locked-note", noteLocked);
            
            card.innerHTML = `
                <div class="note-info">
            
                    <div class="note-title-row">
                        <h4>${escapeHtml(n.title)}</h4>
            
                        <span class="access-badge access-${noteAccess}">
                            ${accessIcon(noteAccess)}
                            ${accessLabel(noteAccess)}
                        </span>
                    </div>
            
                    <div class="note-meta">
                        ${n.views} views
                    </div>
            
                    ${
                        isAdmin
                            ? `<div class="note-drag-hint">
                                   Hold and drag to reorder
                               </div>`
                            : ""
                    }
            
                </div>
            
                ${orderControlsHtml}
            `;

            notesContainer.appendChild(card);
        });

        if (currentUser && currentUser.role === "admin") {
            initNoteDragOrdering(notesContainer);
        }
    }
}

let searchIndex = {
  categories: [], // {id, name, path}
  notes: [],      // {id, title, category_id}
  ready: false,
};

async function buildSearchIndex() {
  if (!flatCategories.length) await fetchCategoriesTree();

  // Categories
  searchIndex.categories = flatCategories.map(c => ({
    id: c.id,
    name: c.name,
    path: c.path,
  }));

  // Notes (needs category_id from backend — see app.py patch below)
  try {
    const notes = await api("/api/notes");
    searchIndex.notes = notes.map(n => ({
      id: n.id,
      title: n.title,
      category_id: n.category_id,
    }));
  } catch (e) {
    console.warn("Search notes fetch failed:", e);
    searchIndex.notes = [];
  }

  searchIndex.ready = true;
}

function highlightMatch(text, q) {
  const idx = text.toLowerCase().indexOf(q.toLowerCase());
  if (idx < 0) return escapeHtml(text);
  return (
    escapeHtml(text.slice(0, idx)) +
    `<span class="suggestion-highlight">${escapeHtml(text.slice(idx, idx + q.length))}</span>` +
    escapeHtml(text.slice(idx + q.length))
  );
}

function setupSearch(inputEl, suggEl) {
  if (!inputEl || !suggEl) return;

  let selectedIndex = -1;
  let lastItems = [];

  function close() {
    suggEl.classList.add("hidden");
    suggEl.innerHTML = "";
    selectedIndex = -1;
    lastItems = [];
  }

  function open(items) {
    lastItems = items;
    suggEl.classList.toggle("hidden", items.length === 0);

    suggEl.innerHTML = items
      .map((it, i) => `
        <div class="suggestion-item" data-idx="${i}">
          <div class="suggestion-title">${it.titleHtml}</div>
          <div class="suggestion-meta">${escapeHtml(it.meta)}</div>
        </div>
      `)
      .join("");

    suggEl.querySelectorAll(".suggestion-item").forEach((row) => {
      row.addEventListener("mouseenter", () => {
        selectedIndex = parseInt(row.dataset.idx, 10);
        renderSelected();
      });
      row.addEventListener("click", () => {
        const it = lastItems[parseInt(row.dataset.idx, 10)];
        if (it) it.onPick();
        close();
        inputEl.value = "";
      });
    });
  }

  function renderSelected() {
    suggEl.querySelectorAll(".suggestion-item").forEach((row) => {
      row.classList.toggle(
        "selected",
        parseInt(row.dataset.idx, 10) === selectedIndex
      );
    });
  }

  async function search(q) {
    if (!q || q.trim().length < 2) return open([]);
    if (!searchIndex.ready) await buildSearchIndex();

    const query = q.trim().toLowerCase();
    const out = [];

    // Notes first
    for (const n of searchIndex.notes) {
      if (n.title.toLowerCase().includes(query)) {
        const cat = getCategoryById(n.category_id);
        const meta = cat ? cat.path.replaceAll(" :: ", " | ") : "Note";
        out.push({
          titleHtml: highlightMatch(n.title, query),
          meta,
          onPick: () => showNoteView(n.id),
        });
      }
      if (out.length >= 6) break;
    }

    // Then categories
    for (const c of searchIndex.categories) {
      if (c.name.toLowerCase().includes(query)) {
        out.push({
          titleHtml: highlightMatch(c.name, query),
          meta: c.path.replaceAll(" :: ", " | "),
          onPick: () => openCategoryById(c.id),
        });
      }
      if (out.length >= 10) break;
    }

    open(out);
  }

  let t = null;
  inputEl.addEventListener("input", () => {
    clearTimeout(t);
    t = setTimeout(() => search(inputEl.value), 150);
  });

  inputEl.addEventListener("keydown", (e) => {
    if (suggEl.classList.contains("hidden")) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      selectedIndex = Math.min(selectedIndex + 1, lastItems.length - 1);
      renderSelected();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      selectedIndex = Math.max(selectedIndex - 1, 0);
      renderSelected();
    } else if (e.key === "Enter") {
      if (selectedIndex >= 0 && lastItems[selectedIndex]) {
        e.preventDefault();
        lastItems[selectedIndex].onPick();
        close();
        inputEl.value = "";
      }
    } else if (e.key === "Escape") {
      close();
    }
  });

  document.addEventListener("click", (e) => {
    if (!inputEl.contains(e.target) && !suggEl.contains(e.target)) close();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  setupSearch(qs("searchInput"), qs("searchSuggestions"));
  setupSearch(qs("navSearchInput"), qs("navSearchSuggestions"));

  // Build index early (so first search feels instant)
  buildSearchIndex().catch(() => {});
});


function initCollapsibleHeadings(container) {
  if (!container) return;

  const headingSelector = ".heading-block, .main-heading, h1, h2";
  const headings = Array.from(container.querySelectorAll(headingSelector));

  headings.forEach((heading) => {
    const title = heading.classList.contains("heading-block")
      ? heading.querySelector(".main-heading")
      : heading;

    if (!title) return;

    title.style.cursor = "pointer";

    const contentNodes = [];
    let node = heading.nextElementSibling;

    while (node && !node.matches(headingSelector)) {
      contentNodes.push(node);
      node = node.nextElementSibling;
    }

    if (!contentNodes.length) return;

    contentNodes.forEach((n) => n.classList.add("collapsed-section"));

    title.onclick = () => {
      const shouldOpen = contentNodes[0].classList.contains("collapsed-section");

      contentNodes.forEach((n) => {
        n.classList.toggle("collapsed-section", !shouldOpen);
      });
    };
  });
}



async function showNoteView(noteId) {
  switchView("noteView");

  const note = await api(`/api/note/${noteId}`);

  const noteBackBtn = qs("noteBackBtn");
  if (noteBackBtn) {
    noteBackBtn.onclick = () => openCategoryById(note.category_id);
  }

  elements.noteTitle.textContent = note.title;
  elements.noteBody.innerHTML = sanitizeRichText(note.content);

  const cat = getCategoryById(note.category_id);
  const path = cat ? cat.path.replaceAll(" :: ", " | ") : "";
  elements.noteMeta.textContent = path;

  initCollapsibleHeadings(elements.noteBody);
}

async function moveNoteOrder(noteId, direction) {
    if (!currentUser || currentUser.role !== "admin") {
        alert("Admin only");
        return;
    }

    try {
        await api(`/api/note/${noteId}/move`, {
            method: "POST",
            body: JSON.stringify({ direction }),
        });

        if (currentCategoryId) {
            await openCategoryById(currentCategoryId);
        }
    } catch (err) {
        alert("Error moving note: " + err.message);
    }
}

function initNoteDragOrdering(container) {
    let draggedCard = null;

    container.querySelectorAll(".note-item").forEach((card) => {
        card.addEventListener("dragstart", (e) => {
            draggedCard = card;
            card.classList.add("dragging-note");
            e.dataTransfer.effectAllowed = "move";
        });

        card.addEventListener("dragend", async () => {
            if (!draggedCard) return;

            draggedCard.classList.remove("dragging-note");
            draggedCard = null;

            await saveDraggedNoteOrder(container);
        });

        card.addEventListener("dragover", (e) => {
            e.preventDefault();

            const dragging = container.querySelector(".dragging-note");
            if (!dragging) return;

            const afterElement = getDragAfterElement(container, e.clientY);

            if (afterElement == null) {
                container.appendChild(dragging);
            } else {
                container.insertBefore(dragging, afterElement);
            }
        });
    });
}

function getDragAfterElement(container, y) {
    const draggableElements = [
        ...container.querySelectorAll(".note-item:not(.dragging-note)")
    ];

    return draggableElements.reduce(
        (closest, child) => {
            const box = child.getBoundingClientRect();
            const offset = y - box.top - box.height / 2;

            if (offset < 0 && offset > closest.offset) {
                return {
                    offset: offset,
                    element: child,
                };
            }

            return closest;
        },
        {
            offset: Number.NEGATIVE_INFINITY,
            element: null,
        }
    ).element;
}

async function saveDraggedNoteOrder(container) {
    const noteIds = [...container.querySelectorAll(".note-item")]
        .map((card) => parseInt(card.dataset.noteId, 10))
        .filter(Boolean);

    try {
        await api("/api/notes/reorder", {
            method: "POST",
            body: JSON.stringify({ note_ids: noteIds }),
        });

        if (currentCategoryId) {
            await openCategoryById(currentCategoryId);
        }
    } catch (err) {
        alert("Error saving note order: " + err.message);
    }
}

// ==========================================================
// QUESTION BANK
// ==========================================================

let questionBankModules = [];

let selectedQuestionModuleIds = [];

let selectedQuestionCount = 5;

let questionAvailableCount = 0;


let activeQuestionSessionToken = null;

let activeQuestionSession = null;

let activeQuestionPosition = 1;

let activeQuestionData = null;

let activeQuestionStartedAt = null;


let currentSelectedOptionId = null;

let currentExcludedOptionIds = [];


let questionResultData = null;

let questionResultFilter = "all";


let editingQuestionBankQuestionId = null;

let questionEditorOptions = [];
let questionEditorSaving = false;

let selectedHighYieldNoteId = null;

let selectedHighYieldNoteTitle = "";


async function showQuestionBank() {

    switchView("questionBank");

    await loadQuestionBankModules();

    selectedQuestionModuleIds = [];

    selectedQuestionCount = 5;

    updateQuestionBankLanding();

    const unfinished =
        localStorage.getItem(
            "clinicalrootsActiveQuestionSession"
        );

    if (unfinished) {

        const resume =
            confirm(
                "You have an unfinished question session. Resume it?"
            );

        if (resume) {

            activeQuestionSessionToken =
                unfinished;

            await resumeQuestionBankSession();

        }

    }

}


async function loadQuestionBankModules() {

    questionBankModules =
        await api(
            "/api/question-bank/modules"
        );

    renderQuestionBankModules();

}


function renderQuestionBankModules() {

    const grid =
        qs("qbModuleGrid");

    if (!grid) return;

    grid.innerHTML =
        questionBankModules
            .map(module => `

                <button
                    class="qb-module-card
                    ${
                        selectedQuestionModuleIds
                            .includes(module.id)
                            ? "selected"
                            : ""
                    }"

                    onclick="
                        toggleQuestionModule(${module.id})
                    "
                >

                    <strong>
                        ${escapeHtml(module.name)}
                    </strong>

                    <span>
                        ${module.question_count}
                        questions
                    </span>

                </button>

            `)
            .join("");

}


function toggleQuestionModule(moduleId) {

    if (
        selectedQuestionModuleIds
            .includes(moduleId)
    ) {

        selectedQuestionModuleIds =
            selectedQuestionModuleIds
                .filter(
                    id => id !== moduleId
                );

    }

    else {

        selectedQuestionModuleIds
            .push(moduleId);

    }

    questionBankFiltersChanged();

}


function selectAllQuestionModules() {

    selectedQuestionModuleIds =
        questionBankModules
            .map(module => module.id);

    questionBankFiltersChanged();

}


function clearQuestionModules() {

    selectedQuestionModuleIds = [];

    questionBankFiltersChanged();

}


function getSelectedDifficulties() {

    return [
        ...document.querySelectorAll(
            ".qbDifficulty:checked"
        )
    ].map(
        input => input.value
    );

}


function selectQuestionCount(
    count,
    button
) {

    selectedQuestionCount = count;

    document
        .querySelectorAll(
            "#qbQuestionCountOptions .qb-choice"
        )
        .forEach(btn => {

            btn.classList.remove(
                "active"
            );

        });

    button.classList.add("active");

    updateQuestionBankLanding();

}


async function questionBankFiltersChanged() {

    renderQuestionBankModules();

    await updateQuestionAvailableCount();

    updateQuestionBankLanding();

}


async function updateQuestionAvailableCount() {

    if (
        !selectedQuestionModuleIds.length
    ) {

        questionAvailableCount = 0;

        updateQuestionBankLanding();

        return;

    }

    try {

        const data =
            await api(
                "/api/question-bank/available-count",
                {
                    method: "POST",

                    body: JSON.stringify({
                        module_ids:
                            selectedQuestionModuleIds,

                        difficulties:
                            getSelectedDifficulties(),
                    })
                }
            );

        questionAvailableCount =
            data.count || 0;

    }

    catch (err) {

        console.error(
            "Question count error:",
            err
        );

        questionAvailableCount = 0;

    }

    updateQuestionBankLanding();

}


function updateQuestionBankLanding() {

    renderQuestionBankModules();


    const selectedCount =
        selectedQuestionModuleIds.length;


    const moduleCount =
        qs("qbSelectedModuleCount");

    if (moduleCount) {

        moduleCount.textContent =
            `${selectedCount} module${
                selectedCount === 1
                    ? ""
                    : "s"
            } selected`;

    }


    const availability =
        qs("qbAvailableCount");

    if (availability) {

        availability.textContent =
            selectedCount
                ? `${questionAvailableCount} questions available for your current selection`
                : "Select at least one module.";

    }


    document
        .querySelectorAll(
            "#qbQuestionCountOptions .qb-choice"
        )
        .forEach(btn => {

            const value =
                btn.dataset.count;

            if (value === "all") {

                btn.disabled =
                    questionAvailableCount === 0;

                return;

            }

            const count =
                Number(value);

            btn.disabled =
                count >
                questionAvailableCount;

        });


    const selectedModules =
        questionBankModules
            .filter(module =>
                selectedQuestionModuleIds
                    .includes(module.id)
            )
            .map(module => module.name);


    const difficulty =
        getSelectedDifficulties();


    const summary =
        qs("qbSessionSummary");


    if (summary) {

        if (!selectedCount) {

            summary.innerHTML =
                "Select at least one module to continue.";

        }

        else {

            summary.innerHTML = `
                <p>
                    <strong>Modules:</strong>
                    ${selectedModules
                        .map(escapeHtml)
                        .join(", ")}
                </p>

                <p>
                    <strong>Questions:</strong>
                    ${
                        selectedQuestionCount === "all"
                            ? `All available (${questionAvailableCount})`
                            : selectedQuestionCount
                    }
                </p>

                <p>
                    <strong>Difficulty:</strong>
                    ${
                        difficulty.length === 3
                            ? "Mixed"
                            : difficulty
                                .map(
                                    d =>
                                        d[0]
                                            .toUpperCase()
                                        + d.slice(1)
                                )
                                .join(", ")
                    }
                </p>

                <p>
                    <strong>Mode:</strong>
                    Tutor
                </p>
            `;

        }

    }


    const startButton =
        qs("qbStartButton");


    if (startButton) {

        const countValid =
            selectedQuestionCount === "all"
                ? questionAvailableCount > 0
                : selectedQuestionCount
                    <= questionAvailableCount;


        startButton.disabled =
            !selectedCount
            ||
            !countValid
            ||
            questionAvailableCount === 0
            ||
            difficulty.length === 0;

    }

}
async function startQuestionBankSession() {

    const difficulties =
        getSelectedDifficulties();


    if (
        !selectedQuestionModuleIds.length
    ) {

        return;

    }


    const order =
        document.querySelector(
            'input[name="qbOrder"]:checked'
        )?.value || "random";


    try {

        const data =
            await api(
                "/api/question-bank/session",
                {
                    method: "POST",

                    body: JSON.stringify({

                        module_ids:
                            selectedQuestionModuleIds,

                        difficulties,

                        question_count:
                            selectedQuestionCount,

                        mode: "tutor",

                        order,

                    })

                }
            );


        activeQuestionSessionToken =
            data.session_token;


        localStorage.setItem(
            "clinicalrootsActiveQuestionSession",
            activeQuestionSessionToken
        );


        activeQuestionPosition = 1;


        await loadActiveQuestionSession();


        switchView(
            "questionSession"
        );


        await loadCurrentQuestion();

    }

    catch (err) {

        alert(
            "Could not start session: "
            + err.message
        );

    }

}


async function resumeQuestionBankSession() {

    try {

        await loadActiveQuestionSession();

        if (
            activeQuestionSession.status
            === "completed"
        ) {

            localStorage.removeItem(
                "clinicalrootsActiveQuestionSession"
            );

            return;

        }


        const firstUnanswered =
            activeQuestionSession
                .questions
                .find(
                    question =>
                        !question.submitted
                );


        activeQuestionPosition =
            firstUnanswered
                ? firstUnanswered.position
                : 1;


        switchView(
            "questionSession"
        );


        await loadCurrentQuestion();

    }

    catch (err) {

        localStorage.removeItem(
            "clinicalrootsActiveQuestionSession"
        );

        console.error(err);

    }

}


async function loadActiveQuestionSession() {

    activeQuestionSession =
        await api(
            `/api/question-bank/session/${activeQuestionSessionToken}`
        );

    renderQuestionNavigator();

}

async function loadCurrentQuestion() {

    if (
        !activeQuestionSessionToken
    ) return;


    activeQuestionStartedAt =
        Date.now();


    activeQuestionData =
        await api(
            `/api/question-bank/session/${activeQuestionSessionToken}/question/${activeQuestionPosition}`
        );


    currentSelectedOptionId =
        activeQuestionData
            .selected_option_id;


    currentExcludedOptionIds =
        activeQuestionData
            .excluded_option_ids || [];


    renderCurrentQuestion();

}


function renderCurrentQuestion() {

    const q =
        activeQuestionData;


    if (!q) return;


    qs("qbQuestionNumber")
        .textContent =
        `Question ${q.position} of ${activeQuestionSession.total_questions}`;


    const metaParts = [
        q.module,
        q.topic,
        q.difficulty
            ? (
                q.difficulty[0]
                    .toUpperCase()
                + q.difficulty.slice(1)
            )
            : ""
    ].filter(Boolean);


    qs("qbQuestionMeta")
        .textContent =
        metaParts.join(" · ");


    qs("qbQuestionStem")
        .innerHTML =
        escapeHtml(q.stem)
            .replace(/\n/g, "<br>");


    const percentage =
        (
            q.position
            /
            activeQuestionSession
                .total_questions
        ) * 100;


    qs("qbProgressFill")
        .style.width =
        `${percentage}%`;


    const letters =
        "ABCDEFGHIJKLMNOPQRSTUVWXYZ";


    qs("qbAnswerOptions")
        .innerHTML =
        q.options
            .map(
                (option, index) => {

                    const selected =
                        currentSelectedOptionId
                        === option.id;


                    const excluded =
                        currentExcludedOptionIds
                            .includes(option.id);


                    let resultClass = "";


                    if (
                        q.submitted
                        &&
                        q.feedback
                    ) {

                        if (
                            option.id
                            ===
                            q.feedback
                                .correct_option_id
                        ) {

                            resultClass =
                                "correct";

                        }

                        else if (
                            option.id
                            ===
                            currentSelectedOptionId
                        ) {

                            resultClass =
                                "incorrect";

                        }

                    }


                    return `

                        <div
                            class="
                                qb-answer-option
                                ${selected ? "selected" : ""}
                                ${excluded ? "excluded" : ""}
                                ${resultClass}
                            "

                            onclick="
                                selectQuestionOption(
                                    ${option.id}
                                )
                            "
                        >

                            <span
                                class="qb-answer-letter"
                            >
                                ${letters[index]}
                            </span>


                            <span
                                class="qb-answer-text"
                            >
                                ${escapeHtml(option.text)}
                            </span>


                            <button
                                type="button"

                                class="qb-exclude-answer"

                                aria-label="
                                    Exclude answer
                                    ${letters[index]}
                                "

                                onclick="
                                    event.stopPropagation();

                                    toggleExcludedQuestionOption(
                                        ${option.id}
                                    )
                                "
                            >
                                ×
                            </button>

                        </div>

                    `;

                }
            )
            .join("");


    const submit =
        qs("qbSubmitAnswerButton");


    submit.disabled =
        !currentSelectedOptionId
        ||
        q.submitted;


    submit.classList.toggle(
        "hidden",
        q.submitted
    );


    const flagButton =
        qs("qbFlagButton");


    flagButton.classList.toggle(
        "active",
        !!q.flagged
    );


    if (q.submitted) {

        renderQuestionFeedback(
            q.feedback
        );

    }

    else {

        qs("qbFeedback")
            .classList.add(
                "hidden"
            );

        qs("qbFeedback")
            .innerHTML = "";

    }


    renderQuestionNavigator();

}

async function selectQuestionOption(
    optionId
) {

    if (
        activeQuestionData
            ?.submitted
    ) return;


    if (
        currentExcludedOptionIds
            .includes(optionId)
    ) return;


    currentSelectedOptionId =
        optionId;


    await saveCurrentQuestionState();


    renderCurrentQuestion();

}


async function toggleExcludedQuestionOption(
    optionId
) {

    if (
        activeQuestionData
            ?.submitted
    ) return;


    if (
        currentExcludedOptionIds
            .includes(optionId)
    ) {

        currentExcludedOptionIds =
            currentExcludedOptionIds
                .filter(
                    id => id !== optionId
                );

    }

    else {

        currentExcludedOptionIds
            .push(optionId);


        if (
            currentSelectedOptionId
            === optionId
        ) {

            currentSelectedOptionId =
                null;

        }

    }


    await saveCurrentQuestionState();


    renderCurrentQuestion();

}


async function saveCurrentQuestionState(
    skipped = null
) {

    if (
        !activeQuestionSessionToken
        ||
        activeQuestionData
            ?.submitted
    ) return;


    const currentSessionState =
        activeQuestionSession
            ?.questions
            ?.find(
                q =>
                    q.position
                    ===
                    activeQuestionPosition
            );


    const flagged =
        activeQuestionData
            ?.flagged || false;


    await api(
        `/api/question-bank/session/${activeQuestionSessionToken}/question/${activeQuestionPosition}/state`,
        {
            method: "PUT",

            body: JSON.stringify({

                selected_option_id:
                    currentSelectedOptionId,

                is_flagged:
                    flagged,

                is_skipped:
                    skipped === null
                        ? (
                            currentSessionState
                                ?.skipped
                            || false
                        )
                        : skipped,

                excluded_option_ids:
                    currentExcludedOptionIds,

            })

        }
    );


    await loadActiveQuestionSession();

}

async function submitCurrentQuestionAnswer() {

    if (
        !currentSelectedOptionId
        ||
        activeQuestionData
            ?.submitted
    ) return;


    const elapsed =
        Math.max(
            0,
            Math.round(
                (
                    Date.now()
                    -
                    activeQuestionStartedAt
                )
                / 1000
            )
        );


    try {

        await api(
            `/api/question-bank/session/${activeQuestionSessionToken}/question/${activeQuestionPosition}/submit`,
            {
                method: "POST",

                body: JSON.stringify({

                    selected_option_id:
                        currentSelectedOptionId,

                    time_spent_seconds:
                        elapsed,

                })

            }
        );


        await loadActiveQuestionSession();


        await loadCurrentQuestion();

    }

    catch (err) {

        alert(
            "Could not submit answer: "
            + err.message
        );

    }

}

function renderQuestionFeedback(
    feedback
) {

    const container =
        qs("qbFeedback");


    if (
        !container
        ||
        !feedback
    ) return;


    container.classList.remove(
        "hidden"
    );


    const statusHtml =
        feedback.correct

            ? `
                <div
                    class="
                        qb-feedback-status
                        correct
                    "
                >
                    ✓ Correct
                </div>
            `

            : `
                <div
                    class="
                        qb-feedback-status
                        incorrect
                    "
                >
                    ✕ Incorrect
                </div>
            `;


    const optionExplanations =
        feedback
            .option_explanations
            ?.filter(
                item =>
                    item.explanation
            )
            .map(
                item => {

                    const option =
                        activeQuestionData
                            .options
                            .find(
                                o =>
                                    o.id
                                    ===
                                    item.option_id
                            );


                    return `

                        <div
                            class="qb-explanation-card"
                        >

                            <strong>
                                ${
                                    item.is_correct
                                        ? "✓ Correct answer"
                                        : "Why this option is incorrect"
                                }
                            </strong>

                            <p>
                                ${
                                    option
                                        ? escapeHtml(
                                            option.text
                                        )
                                        : ""
                                }
                            </p>

                            <p>
                                ${escapeHtml(
                                    item.explanation
                                )}
                            </p>

                        </div>

                    `;

                }
            )
            .join("")
        || "";


    container.innerHTML = `

        ${statusHtml}


        ${
            feedback
                .correct_answer_explanation

            ? `
                <div
                    class="qb-explanation-card"
                >

                    <h3>
                        Answer Explanation
                    </h3>

                    <p>
                        ${escapeHtml(
                            feedback
                                .correct_answer_explanation
                        )}
                    </p>

                </div>
            `

            : ""
        }


        ${
            feedback.overall_explanation

            ? `
                <div
                    class="qb-explanation-card"
                >

                    <h3>
                        Clinical Reasoning
                    </h3>

                    <p>
                        ${escapeHtml(
                            feedback
                                .overall_explanation
                        )}
                    </p>

                </div>
            `

            : ""
        }


        ${optionExplanations}


        ${
            feedback.key_learning_point

            ? `
                <div
                    class="qb-learning-point"
                >

                    <strong>
                        🌱 Key Learning Point
                    </strong>

                    <p>
                        ${escapeHtml(
                            feedback
                                .key_learning_point
                        )}
                    </p>

                </div>
            `

            : ""
        }


        ${
            feedback.clinical_tip

            ? `
                <div
                    class="qb-learning-point"
                >

                    <strong>
                        Clinical Tip
                    </strong>

                    <p>
                        ${escapeHtml(
                            feedback
                                .clinical_tip
                        )}
                    </p>

                </div>
            `

            : ""
        }

    `;

}
async function previousQuestion() {

    if (
        activeQuestionPosition <= 1
    ) return;


    activeQuestionPosition--;


    await loadCurrentQuestion();

}


async function nextQuestion() {

    if (
        activeQuestionPosition
        >=
        activeQuestionSession
            .total_questions
    ) return;


    activeQuestionPosition++;


    await loadCurrentQuestion();

}


async function skipCurrentQuestion() {

    if (
        activeQuestionData
            ?.submitted
    ) {

        await nextQuestion();

        return;

    }


    await saveCurrentQuestionState(
        true
    );


    await nextQuestion();

}


async function toggleCurrentQuestionFlag() {

    if (!activeQuestionData) return;


    activeQuestionData.flagged =
        !activeQuestionData.flagged;


    await api(
        `/api/question-bank/session/${activeQuestionSessionToken}/question/${activeQuestionPosition}/state`,
        {
            method: "PUT",

            body: JSON.stringify({

                selected_option_id:
                    currentSelectedOptionId,

                is_flagged:
                    activeQuestionData
                        .flagged,

                is_skipped:
                    activeQuestionData
                        .skipped,

                excluded_option_ids:
                    currentExcludedOptionIds,

            })

        }
    );


    await loadActiveQuestionSession();


    renderCurrentQuestion();

}
function renderQuestionNavigator() {

    const grid =
        qs("qbNavigatorGrid");


    if (
        !grid
        ||
        !activeQuestionSession
    ) return;


    grid.innerHTML =
        activeQuestionSession
            .questions
            .map(question => {

                const classes = [
                    "qb-navigator-number"
                ];


                if (
                    question.position
                    ===
                    activeQuestionPosition
                ) {

                    classes.push(
                        "current"
                    );

                }


                if (
                    question.submitted
                ) {

                    classes.push(
                        "answered"
                    );

                }


                if (
                    question.flagged
                ) {

                    classes.push(
                        "flagged"
                    );

                }


                return `

                    <button
                        class="${classes.join(" ")}"

                        onclick="
                            goToQuestion(
                                ${question.position}
                            )
                        "
                    >
                        ${question.position}
                    </button>

                `;

            })
            .join("");

}


async function goToQuestion(
    position
) {

    activeQuestionPosition =
        position;


    await loadCurrentQuestion();


    qs("qbQuestionNavigator")
        ?.classList.remove(
            "mobile-open"
        );

}


function toggleQuestionNavigator() {

    qs("qbQuestionNavigator")
        ?.classList.toggle(
            "mobile-open"
        );

}

async function finishQuestionBankSession() {

    if (
        !confirm(
            "Finish this question session?"
        )
    ) return;


    try {

        await api(
            `/api/question-bank/session/${activeQuestionSessionToken}/finish`,
            {
                method: "POST"
            }
        );


        localStorage.removeItem(
            "clinicalrootsActiveQuestionSession"
        );


        await showQuestionBankResults();

    }

    catch (err) {

        alert(
            "Could not finish session: "
            + err.message
        );

    }

}


function confirmEndQuestionSession() {

    if (
        confirm(
            "Leave the session? Your progress is saved and you can resume later."
        )
    ) {

        showQuestionBank();

    }

}


async function showQuestionBankResults() {

    switchView(
        "questionResults"
    );


    questionResultData =
        await api(
            `/api/question-bank/session/${activeQuestionSessionToken}/results`
        );


    qs("qbResultPercentage")
        .textContent =
        `${questionResultData.percentage}%`;


    qs("qbResultScore")
        .textContent =
        `${questionResultData.score} / ${questionResultData.total}`;


    qs("qbResultCorrect")
        .textContent =
        questionResultData.correct;


    qs("qbResultIncorrect")
        .textContent =
        questionResultData.incorrect;


    qs("qbResultUnanswered")
        .textContent =
        questionResultData.unanswered;


    qs("qbResultTime")
        .textContent =
        formatQuestionBankTime(
            questionResultData
                .total_time_seconds
        );


    renderQuestionBankPerformance(
        "qbModuleResults",
        questionResultData.modules
    );


    renderQuestionBankPerformance(
        "qbDifficultyResults",
        questionResultData
            .difficulties
    );


    filterResultQuestions(
        "all"
    );

}


function formatQuestionBankTime(
    seconds
) {

    const minutes =
        Math.floor(
            seconds / 60
        );


    const remainder =
        seconds % 60;


    return `${minutes}:${String(
        remainder
    ).padStart(2, "0")}`;

}


function renderQuestionBankPerformance(
    containerId,
    data
) {

    const container =
        qs(containerId);


    if (!container) return;


    container.innerHTML =
        Object.entries(data)
            .map(([name, stats]) => {

                const percentage =
                    stats.total
                        ? Math.round(
                            (
                                stats.correct
                                /
                                stats.total
                            )
                            * 100
                        )
                        : 0;


                return `

                    <div
                        class="qb-performance-row"
                    >

                        <div
                            class="qb-performance-row-top"
                        >
                            <strong>
                                ${escapeHtml(name)}
                            </strong>

                            <span>
                                ${stats.correct}
                                /
                                ${stats.total}
                                (${percentage}%)
                            </span>
                        </div>

                        <div
                            class="qb-performance-bar"
                        >

                            <div
                                class="qb-performance-fill"

                                style="
                                    width:
                                    ${percentage}%;
                                "
                            ></div>

                        </div>

                    </div>

                `;

            })
            .join("");

}


function filterResultQuestions(
    filter
) {

    questionResultFilter =
        filter;


    if (!questionResultData) return;


    let questions =
        questionResultData.questions;


    if (filter === "correct") {

        questions =
            questions.filter(
                q => q.correct === true
            );

    }


    else if (
        filter === "incorrect"
    ) {

        questions =
            questions.filter(
                q => q.correct === false
            );

    }


    else if (
        filter === "flagged"
    ) {

        questions =
            questions.filter(
                q => q.flagged
            );

    }


    else if (
        filter === "unanswered"
    ) {

        questions =
            questions.filter(
                q => !q.submitted
            );

    }


    const container =
        qs("qbResultQuestions");


    container.innerHTML =
        questions
            .map(question => `

                <div
                    class="qb-result-question-row"
                >

                    <strong>
                        Question
                        ${question.position}
                    </strong>

                    <div
                        class="qb-admin-question-meta"
                    >
                        ${escapeHtml(
                            question.module
                        )}

                        ${question.topic
                            ? " · "
                              + escapeHtml(
                                  question.topic
                              )
                            : ""
                        }

                        ·

                        ${
                            question.correct === true
                                ? "✓ Correct"
                                : question.correct === false
                                    ? "✕ Incorrect"
                                    : "Unanswered"
                        }
                    </div>

                    <p>
                        ${escapeHtml(
                            question.stem
                        )}
                    </p>

                </div>

            `)
            .join("");

}
async function showQuestionBankAdmin() {

    if (
        !currentUser
        ||
        currentUser.role !== "admin"
    ) {

        alert("Admin only.");

        return;

    }


    switchView(
        "questionBankAdmin"
    );


    await loadQuestionBankModules();


    fillQuestionAdminModuleFilter();


    await loadAdminQuestions();

}


function fillQuestionAdminModuleFilter() {

    const select =
        qs("qbAdminModuleFilter");


    if (!select) return;


    select.innerHTML =
        `
            <option value="">
                All modules
            </option>
        `
        +
        questionBankModules
            .map(module => `
                <option value="${module.id}">
                    ${escapeHtml(
                        module.name
                    )}
                </option>
            `)
            .join("");

}


async function loadAdminQuestions() {

    const container =
        qs("qbAdminQuestionList");


    if (!container) return;


    const search =
        qs("qbAdminSearch")
            ?.value
            ?.trim()
        || "";


    const module =
        qs("qbAdminModuleFilter")
            ?.value
        || "";


    const difficulty =
        qs("qbAdminDifficultyFilter")
            ?.value
        || "";


    const status =
        qs("qbAdminStatusFilter")
            ?.value
        || "";


    const params =
        new URLSearchParams();


    if (search) {
        params.set(
            "search",
            search
        );
    }


    if (module) {
        params.set(
            "module",
            module
        );
    }


    if (difficulty) {
        params.set(
            "difficulty",
            difficulty
        );
    }


    if (status) {
        params.set(
            "status",
            status
        );
    }


    try {

        const questions =
            await api(
                `/api/admin/question-bank/questions?${params.toString()}`
            );


        if (!questions.length) {

            container.innerHTML = `
                <div class="empty-state">
                    <p>No questions found.</p>
                </div>
            `;

            return;

        }


        container.innerHTML =
            questions
                .map(question => `

                    <div
                        class="qb-admin-question"
                    >

                        <div>

                            <strong>
                                ${
                                    escapeHtml(
                                        question.internal_title
                                        ||
                                        question.stem
                                            .slice(
                                                0,
                                                100
                                            )
                                    )
                                }
                            </strong>

                            <div
                                class="qb-admin-question-meta"
                            >
                                #${question.id}

                                ·
                                ${escapeHtml(
                                    question.module_name
                                )}

                                ${
                                    question.topic_name
                                        ? " · "
                                          + escapeHtml(
                                              question.topic_name
                                          )
                                        : ""
                                }

                                ·
                                ${escapeHtml(
                                    question.difficulty
                                )}

                                ·
                                ${escapeHtml(
                                    question.status
                                )}
                            </div>

                        </div>


                        <div>

                            <button
                                class="btn btn-primary"

                                onclick="
                                    showQuestionEditor(
                                        ${question.id}
                                    )
                                "
                            >
                                Edit
                            </button>

                            <button
                                class="btn btn-danger"

                                onclick="
                                    archiveQuestionBankQuestion(
                                        ${question.id}
                                    )
                                "
                            >
                                Archive
                            </button>

                        </div>

                    </div>

                `)
                .join("");

    }

    catch (err) {

        container.innerHTML = `
            <div class="empty-state">
                ${escapeHtml(
                    err.message
                )}
            </div>
        `;

    }

}

async function adminAddQuestionModule() {

    const name =
        prompt(
            "New Question Bank module:"
        );


    if (!name) return;


    try {

        await api(
            "/api/admin/question-bank/module",
            {
                method: "POST",

                body:
                    JSON.stringify({
                        name
                    })
            }
        );


        await loadQuestionBankModules();


        fillQuestionAdminModuleFilter();


        alert(
            "Module created."
        );

    }

    catch (err) {

        alert(
            "Error: "
            + err.message
        );

    }

}


async function adminAddQuestionTopic() {

    if (
        !questionBankModules.length
    ) {

        await loadQuestionBankModules();

    }


    const moduleName =
        prompt(
            "Type the exact module name:"
        );


    if (!moduleName) return;


    const module =
        questionBankModules
            .find(
                item =>
                    item.name
                        .toLowerCase()
                    ===
                    moduleName
                        .trim()
                        .toLowerCase()
            );


    if (!module) {

        alert(
            "Module not found."
        );

        return;

    }


    const topicName =
        prompt(
            `New topic under "${module.name}":`
        );


    if (!topicName) return;


    await api(
        "/api/admin/question-bank/topic",
        {method: "POST",
            body:
                JSON.stringify({
                    module_id: module.id,
                    name:topicName,
                })

        }
    );
    alert("Topic created." );

}
async function showQuestionEditor(questionId = null) {
    if (!currentUser || currentUser.role !== "admin") return;

    switchView("questionEditor");

    editingQuestionBankQuestionId = questionId;
    selectedHighYieldNoteId = null;
    selectedHighYieldNoteTitle = "";

    await loadQuestionBankModules();

    fillQuestionEditorModules();

    if (questionId) {
        qs("qbEditorHeading").textContent = "Edit Question";
        await loadQuestionIntoEditor(questionId);
    } else {
        qs("qbEditorHeading").textContent = "New Question";
        resetQuestionEditor();
    }
}

function fillQuestionEditorModules() {
    const select = qs("qbEditorModule");

    select.innerHTML =
        `<option value="">Select module</option>` +
        questionBankModules
            .map(
                module =>
                    `<option value="${module.id}">${escapeHtml(module.name)}</option>`
            )
            .join("");
}

function resetQuestionEditor() {
    qs("qbEditorInternalTitle").value = "";
    qs("qbEditorModule").value = "";

    qs("qbEditorTopic").innerHTML =
        `<option value="">No topic</option>`;

    qs("qbEditorDifficulty").value = "medium";
    qs("qbEditorStem").value = "";
    qs("qbEditorOverallExplanation").value = "";
    qs("qbEditorCorrectExplanation").value = "";
    qs("qbEditorLearningPoint").value = "";
    qs("qbEditorClinicalTip").value = "";
    qs("qbEditorCommonMistake").value = "";
    qs("qbEditorSafetyPoint").value = "";
    qs("qbEditorReferences").value = "";
    qs("qbHighYieldSearch").value = "";
    qs("qbHighYieldAnchor").value = "";

    qs("qbSelectedHighYield").classList.add("hidden");

    questionEditorOptions = [];

    for (let i = 0; i < 5; i++) {
        questionEditorOptions.push({
            text: "",
            explanation: "",
            is_correct: i === 0,
        });
    }

    renderQuestionEditorOptions();
}

function renderQuestionEditorOptions() {

    const container =
        qs("qbEditorOptions");


    const letters =
        "ABCDEFGHIJKLMNOPQRSTUVWXYZ";


    container.innerHTML =
        questionEditorOptions
            .map(
                (option, index) => `

                    <div
                        class="qb-editor-option"
                    >

                        <div
                            class="qb-editor-option-correct"
                        >

                            <input
                                type="radio"

                                name="qbCorrectOption"

                                ${
                                    option.is_correct
                                        ? "checked"
                                        : ""
                                }

                                onchange="
                                    setCorrectQuestionEditorOption(
                                        ${index}
                                    )
                                "
                            >

                        </div>


                        <div
                            class="qb-editor-option-fields"
                        >

                            <label>
                                Answer
                                ${letters[index]}
                            </label>

                            <input
                                class="form-input"

                                value="${escapeHtml(
                                    option.text
                                )}"

                                oninput="
                                    updateQuestionEditorOptionText(
                                        ${index},
                                        this.value
                                    )
                                "

                                placeholder="Answer option"
                            >


                            <textarea
                                class="form-textarea"

                                oninput="
                                    updateQuestionEditorOptionExplanation(
                                        ${index},
                                        this.value
                                    )
                                "

                                placeholder="
                                    Explain why this option is correct or incorrect...
                                "
                            >${escapeHtml(
                                option.explanation
                            )}</textarea>

                        </div>


                        <button
                            type="button"

                            class="qb-option-remove"

                            onclick="
                                removeQuestionEditorOption(
                                    ${index}
                                )
                            "
                        >
                            ×
                        </button>

                    </div>

                `
            )
            .join("");

}


function addQuestionEditorOption() {

    questionEditorOptions.push({
        text: "",
        explanation: "",
        is_correct: false,
    });


    renderQuestionEditorOptions();

}


function removeQuestionEditorOption(
    index
) {

    if (
        questionEditorOptions.length <= 2
    ) {

        alert(
            "At least two options are required."
        );

        return;

    }


    const removedCorrect =
        questionEditorOptions[index]
            ?.is_correct;


    questionEditorOptions.splice(
        index,
        1
    );


    if (
        removedCorrect
        &&
        questionEditorOptions.length
    ) {

        questionEditorOptions[0]
            .is_correct = true;

    }


    renderQuestionEditorOptions();

}


function setCorrectQuestionEditorOption(
    index
) {

    questionEditorOptions
        .forEach(
            (
                option,
                optionIndex
            ) => {

                option.is_correct =
                    optionIndex
                    === index;

            }
        );


    renderQuestionEditorOptions();

}


function updateQuestionEditorOptionText(
    index,
    value
) {

    questionEditorOptions[index]
        .text = value;

}


function updateQuestionEditorOptionExplanation(
    index,
    value
) {

    questionEditorOptions[index]
        .explanation = value;

}
async function loadQuestionEditorTopics(
    selectedTopicId = null
) {

    const moduleId =
        qs("qbEditorModule")
            .value;


    const topicSelect =
        qs("qbEditorTopic");


    topicSelect.innerHTML = `
        <option value="">
            No topic
        </option>
    `;


    if (!moduleId) return;


    const topics =
        await api(
            `/api/question-bank/topics?module=${moduleId}`
        );


    topics.forEach(topic => {

        const option =
            document.createElement(
                "option"
            );


        option.value =
            topic.id;


        option.textContent =
            topic.name;


        topicSelect
            .appendChild(
                option
            );

    });


    if (selectedTopicId) {

        topicSelect.value =
            selectedTopicId;

    }

}
async function searchQuestionHighYieldNotes() {

    const query =
        qs("qbHighYieldSearch")
            .value
            .trim();


    const results =
        qs(
            "qbHighYieldSearchResults"
        );


    if (
        query.length < 2
    ) {

        results.innerHTML = "";

        return;

    }


    try {

        const notes =
            await api(
                `/api/admin/question-bank/high-yield-search?q=${encodeURIComponent(query)}`
            );


        // Use DOM listeners instead of building JavaScript in HTML attributes.
        // Titles may contain apostrophes, quotes or backslashes.
        if (qs("qbHighYieldSearch").value.trim() !== query) return;
        results.replaceChildren();
        for (const note of notes) {
            const button = document.createElement("button");
            button.type = "button";
            button.className = "qb-hy-search-result";
            button.textContent = note.title || "";
            button.addEventListener("click", () =>
                selectQuestionHighYieldNote(note.id, note.title || "")
            );
            results.appendChild(button);
        }

    }

    catch (err) {

        console.error(err);

    }

}


function selectQuestionHighYieldNote(
    id,
    title
) {

    selectedHighYieldNoteId =
        id;

    selectedHighYieldNoteTitle =
        title;


    qs(
        "qbHighYieldSearchResults"
    ).innerHTML = "";


    const selected =
        qs("qbSelectedHighYield");


    selected.classList.remove(
        "hidden"
    );


    selected.innerHTML = `

        <strong>
            Related note:
        </strong>

        ${escapeHtml(title)}

        <button
            type="button"
            class="qb-text-button"
            onclick="
                clearQuestionHighYieldNote()
            "
        >
            Remove
        </button>

    `;

}


function clearQuestionHighYieldNote() {

    selectedHighYieldNoteId = null;

    selectedHighYieldNoteTitle = "";


    qs("qbSelectedHighYield")
        .classList.add(
            "hidden"
        );


    qs("qbSelectedHighYield")
        .innerHTML = "";

}

async function saveQuestionFromEditor(status) {
    if (questionEditorSaving) return;

    const field = id => (qs(id)?.value || "").trim();
    const enteredOptions = questionEditorOptions.map(option => ({
        text: String(option.text ?? "").trim(),
        explanation: String(option.explanation ?? "").trim(),
        is_correct: Boolean(option.is_correct),
    }));

    // The editor starts with five empty slots, while the API allows two or more.
    // Ignore truly unused slots but never silently discard an explanation.
    if (enteredOptions.some(option => !option.text && option.explanation)) {
        alert("Add answer text to each option that has an explanation.");
        return;
    }
    const options = enteredOptions.filter(option => option.text);
    const payload = {
        internal_title: field("qbEditorInternalTitle"),
        module_id: Number(field("qbEditorModule")),
        topic_id: Number(field("qbEditorTopic")) || null,
        difficulty: field("qbEditorDifficulty"),
        stem: field("qbEditorStem"),
        overall_explanation: field("qbEditorOverallExplanation"),
        correct_answer_explanation: field("qbEditorCorrectExplanation"),
        key_learning_point: field("qbEditorLearningPoint"),
        clinical_tip: field("qbEditorClinicalTip"),
        common_mistake: field("qbEditorCommonMistake"),
        fy1_safety_point: field("qbEditorSafetyPoint"),
        references: field("qbEditorReferences"),
        status,
        options,
        primary_high_yield_note_id: selectedHighYieldNoteId,
        high_yield_anchor: field("qbHighYieldAnchor"),
    };

    if (!payload.module_id || !payload.stem) {
        alert("Module and question stem are required.");
        return;
    }
    if (options.length < 2) {
        alert("Enter at least two answer options. Unused blank slots may be left empty.");
        return;
    }
    if (new Set(options.map(option => option.text.toLowerCase())).size !== options.length) {
        alert("Duplicate answer options are not allowed.");
        return;
    }
    if (options.filter(option => option.is_correct).length !== 1) {
        alert("Select exactly one of the filled answer options as correct.");
        return;
    }

    const questionId = editingQuestionBankQuestionId;
    questionEditorSaving = true;
    const buttons = Array.from(document.querySelectorAll("#questionEditorPage .qb-editor-actions button"));
    buttons.forEach(button => button.disabled = true);
    let result;
    try {
        result = await api(
            questionId
                ? "/api/admin/question-bank/question/" + questionId
                : "/api/admin/question-bank/question",
            {
                method: questionId ? "PUT" : "POST",
                body: JSON.stringify(payload),
            }
        );
    } catch (err) {
        let message = err.message || "Unknown error";
        try { message = JSON.parse(message).message || message; } catch (_) {}
        alert("Could not save question: " + message);
        return;
    } finally {
        questionEditorSaving = false;
        buttons.forEach(button => button.disabled = false);
    }

    // The server accepted the save. A refresh error must not suggest retrying
    // the POST (which could create a duplicate question).
    const savedId = questionId || result?.id;
    if (savedId) editingQuestionBankQuestionId = savedId;
    alert(status === "draft" ? "Draft saved." : "Question published.");
    for (const id of ["qbAdminSearch", "qbAdminModuleFilter", "qbAdminDifficultyFilter", "qbAdminStatusFilter"]) {
        const input = qs(id);
        if (input) input.value = "";
    }
    try {
        await showQuestionBankAdmin();
    } catch (err) {
        console.error("Question saved but list refresh failed:", err);
        alert("Question saved. Return to the Question Bank list to refresh it.");
    }
}

async function loadQuestionIntoEditor(
    questionId
) {

    const question =
        await api(
            `/api/admin/question-bank/question/${questionId}`
        );


    qs("qbEditorInternalTitle")
        .value =
        question.internal_title || "";


    qs("qbEditorModule")
        .value =
        question.module_id;


    await loadQuestionEditorTopics(
        question.topic_id
    );


    qs("qbEditorDifficulty")
        .value =
        question.difficulty;


    qs("qbEditorStem")
        .value =
        question.stem || "";


    qs(
        "qbEditorOverallExplanation"
    ).value =
        question.overall_explanation
        || "";


    qs(
        "qbEditorCorrectExplanation"
    ).value =
        question.correct_answer_explanation
        || "";


    qs(
        "qbEditorLearningPoint"
    ).value =
        question.key_learning_point
        || "";


    qs(
        "qbEditorClinicalTip"
    ).value =
        question.clinical_tip
        || "";


    qs(
        "qbEditorCommonMistake"
    ).value =
        question.common_mistake
        || "";


    qs(
        "qbEditorSafetyPoint"
    ).value =
        question.fy1_safety_point
        || "";


    qs("qbEditorReferences")
        .value =
        question.references_text
        || "";


    questionEditorOptions =
        question.options.map(
            option => ({

                text:
                    option.option_text,

                explanation:
                    option.explanation
                    || "",

                is_correct:
                    !!option.is_correct,

            })
        );


    renderQuestionEditorOptions();


    selectedHighYieldNoteId =
        question
            .primary_high_yield_note_id;


    qs("qbHighYieldAnchor")
        .value =
        question.high_yield_anchor
        || "";


    if (
        selectedHighYieldNoteId
    ) {

        const selected =
            qs(
                "qbSelectedHighYield"
            );


        selected.classList.remove(
            "hidden"
        );


        selected.innerHTML =
            `
                High-Yield note
                #${selectedHighYieldNoteId}
            `;
    }
}

async function archiveQuestionBankQuestion(
    questionId
) {

    if (
        !confirm(
            "Archive this question?"
        )
    ) return;


    try {

        await api(
            `/api/admin/question-bank/question/${questionId}`,
            {
                method: "DELETE"
            }
        );


        await loadAdminQuestions();

    }

    catch (err) {

        alert(
            "Could not archive question: "
            + err.message
        );

    }

}

// --------------------------
// HIGH-YIELD PAGE
// --------------------------

let highYieldRootId = null;
let highYieldSelectedNoteId = null;

function normalizeName(name) {
    return String(name || "").toLowerCase().replace(/\s+/g, "").replace(/-/g, "");
}

async function getHighYieldRoot() {
    if (!flatCategories.length) {
        await fetchCategoriesTree();
    }

    const root = flatCategories.find(
        (c) => !c.parent_id && normalizeName(c.name) === "highyield"
    );

    if (!root) {
        alert('High-Yield root category not found. Check app.py seed and reload PythonAnywhere.');
        return null;
    }

    highYieldRootId = root.id;
    return root;
}

function getDirectChildren(parentId) {
    return flatCategories.filter((c) => c.parent_id === parentId);
}

async function showHighYieldPage() {
    switchView("highYield");

    await fetchCategoriesTree();

    const root = await getHighYieldRoot();
    if (!root) return;

    await renderHighYieldSidebar(root.id);

    qs("highYieldBreadcrumb").textContent = "High-Yield Facts";
    qs("highYieldNoteTitle").textContent = "High-Yield Facts";
    qs("highYieldNoteBody").innerHTML = `
        <p>Select a topic from the left menu.</p>
    `;
    qs("highYieldAtGlance").innerHTML = `
        <p>Select a note to edit or view its At a Glance summary.</p>
    `;
    qs("highYieldKeyPoint").classList.add("hidden");
}

async function renderHighYieldSidebar(rootId) {
    const sidebar = qs("highYieldSidebar");
    if (!sidebar) return;

    sidebar.innerHTML = "";

    // High-Yield categories only: alphabetical order
    const categories = getDirectChildren(rootId, true);

    if (!categories.length) {
        sidebar.innerHTML = `
            <div class="empty-state" style="color: rgba(255,255,255,0.75); padding: 1rem 0;">
                <p>No High-Yield categories yet.</p>
            </div>
        `;
        return;
    }

    for (const cat of categories) {
        // High-Yield notes only: alphabetical order
        const notes = (await api(`/api/notes?category=${cat.id}`)).sort((a, b) =>
            a.title.localeCompare(b.title, undefined, {
                sensitivity: "base",
                numeric: true,
            })
        );

        const group = document.createElement("div");
        group.className = "hy-menu-category";

        const notesHtml = notes.length
            ? notes.map((note) => `
                <button class="hy-menu-note" onclick="openHighYieldNote(${note.id})">
                    ${escapeHtml(note.title)}
                </button>
            `).join("")
            : `<div style="color: rgba(255,255,255,0.55); font-size: 0.85rem; padding: 0.5rem 0.65rem;">No notes yet</div>`;

        group.innerHTML = `
            <button class="hy-menu-category-title" onclick="toggleHighYieldCategory(this)">
                <span>
                    <i class="fas fa-stethoscope"></i>
                    ${escapeHtml(cat.name)}
                </span>

                <span class="hy-category-admin">
                    <span class="hy-mini-btn" title="Rename" onclick="event.stopPropagation(); promptRenameHighYieldCategory(${cat.id})">
                        <i class="fas fa-pen"></i>
                    </span>
                    <span class="hy-mini-btn" title="Delete" onclick="event.stopPropagation(); promptDeleteHighYieldCategory(${cat.id})">
                        <i class="fas fa-trash"></i>
                    </span>
                </span>

                <span>⌄</span>
            </button>

            <div class="hy-menu-notes">
                ${notesHtml}
            </div>
        `;

        sidebar.appendChild(group);
    }

    const firstGroup = sidebar.querySelector(".hy-menu-category");
    if (firstGroup) firstGroup.classList.add("open");
}

function toggleHighYieldCategory(button) {
    const group = button.closest(".hy-menu-category");
    if (!group) return;
    group.classList.toggle("open");
}

async function openHighYieldNote(noteId) {
    highYieldSelectedNoteId = noteId;

    const note = await api(`/api/note/${noteId}`);

    qs("highYieldNoteTitle").textContent = note.title;

    const cat = getCategoryById(note.category_id);
    const path = cat ? cat.path.replaceAll(" :: ", " › ") : "High-Yield Facts";
    qs("highYieldBreadcrumb").textContent = path;

    renderHighYieldNoteContent(note.content);
    renderHighYieldAtGlance(note.high_yield_glance || "", note.id);

    document.querySelectorAll(".hy-menu-note").forEach((btn) => {
        btn.classList.toggle(
            "active",
            btn.textContent.trim() === note.title.trim()
        );
    });
}

function isHighYieldHeadingElement(el) {
    if (!el || el.nodeType !== 1) return false;

    return (
        el.matches(".heading-block, .main-heading, h1, h2, h3") ||
        !!el.querySelector(".main-heading")
    );
}

function htmlHasRealContent(html) {
    const temp = document.createElement("div");
    temp.innerHTML = sanitizeRichText(html);

    const text = temp.textContent.replace(/\u00A0/g, " ").trim();
    const hasMedia = temp.querySelector("img, table, iframe");

    return text.length > 0 || !!hasMedia;
}

function renderHighYieldNoteContent(content) {
    const body = qs("highYieldNoteBody");
    const keyBox = qs("highYieldKeyPoint");
    const keyText = qs("highYieldKeyPointText");

    if (!body || !keyBox || !keyText) return;

    const temp = document.createElement("div");
    temp.innerHTML = sanitizeRichText(content);

    const nodes = Array.from(temp.childNodes);

    const firstHeadingIndex = nodes.findIndex((node) => {
        if (node.nodeType !== 1) return false;
        return isHighYieldHeadingElement(node);
    });

    // If there is no heading, keep the note normal and hide Key Point
    if (firstHeadingIndex === -1) {
        keyText.innerHTML = "";
        keyBox.classList.add("hidden");
        body.innerHTML = sanitizeRichText(content) || `<p>No content yet.</p>`;
        return;
    }

    const keyNodes = nodes.slice(0, firstHeadingIndex);
    const bodyNodes = nodes.slice(firstHeadingIndex);

    const keyContainer = document.createElement("div");
    keyNodes.forEach((node) => keyContainer.appendChild(node.cloneNode(true)));

    const bodyContainer = document.createElement("div");
    bodyNodes.forEach((node) => bodyContainer.appendChild(node.cloneNode(true)));

    const keyHtml = keyContainer.innerHTML.trim();
    const bodyHtml = bodyContainer.innerHTML.trim();

    if (htmlHasRealContent(keyHtml)) {
        keyText.innerHTML = sanitizeRichText(keyHtml);
        keyBox.classList.remove("hidden");
    } else {
        keyText.innerHTML = "";
        keyBox.classList.add("hidden");
    }

    body.innerHTML = sanitizeRichText(bodyHtml) || `<p>No note body after the first heading yet.</p>`;
}

function renderHighYieldAtGlance(glanceContent = "", noteId = null) {
    const glance = qs("highYieldAtGlance");
    if (!glance) return;

    const isAdmin = currentUser && currentUser.role === "admin";

    if (isAdmin && noteId) {
        glance.innerHTML = `
            <div class="hy-glance-editor-wrap">
                <div class="hy-glance-toolbar">
                    <button type="button" class="editor-btn" onclick="formatHighYieldGlanceText('bold')" title="Bold">
                        <i class="fas fa-bold"></i>
                    </button>

                    <button type="button" class="editor-btn" onclick="formatHighYieldGlanceText('italic')" title="Italic">
                        <i class="fas fa-italic"></i>
                    </button>

                    <button type="button" class="editor-btn" onclick="formatHighYieldGlanceText('underline')" title="Underline">
                        <i class="fas fa-underline"></i>
                    </button>

                    <button type="button" class="editor-btn" onclick="formatHighYieldGlanceText('insertUnorderedList')" title="List">
                        <i class="fas fa-list-ul"></i>
                    </button>
                </div>

                <div
                    id="highYieldGlanceEditor"
                    class="hy-glance-editor"
                    contenteditable="true"
                    data-note-id="${noteId}"
                >${sanitizeRichText(glanceContent)}</div>

                <button
                    type="button"
                    class="btn btn-primary hy-glance-save-btn"
                    onclick="saveHighYieldGlance()"
                >
                    Save At a Glance
                </button>
            </div>
        `;

        return;
    }

    if (htmlHasRealContent(glanceContent)) {
        glance.innerHTML = `
            <div class="hy-glance-view">
                ${sanitizeRichText(glanceContent)}
            </div>
        `;
    } else {
        glance.innerHTML = `
            <p>No At a Glance summary yet.</p>
        `;
    }
}

function formatHighYieldGlanceText(cmd) {
    const editor = qs("highYieldGlanceEditor");
    if (!editor) return;

    restoreHighYieldGlanceSelection();

    editor.focus();
    document.execCommand(cmd, false, null);

    saveHighYieldGlanceSelection();
}

async function saveHighYieldGlance() {
    const editor = qs("highYieldGlanceEditor");

    if (!editor || !highYieldSelectedNoteId) {
        alert("No High-Yield note selected.");
        return;
    }

    try {
        await api(`/api/note/${highYieldSelectedNoteId}/high_yield_glance`, {
            method: "PUT",
            body: JSON.stringify({
                high_yield_glance: sanitizeRichText(editor.innerHTML).trim(),
            }),
        });

        alert("At a Glance saved.");
    } catch (err) {
        alert("Error saving At a Glance: " + err.message);
    }
}

async function addHighYieldCategory() {
    const root = await getHighYieldRoot();
    if (!root) return;

    await promptAddSubcategory(root.id);
    await fetchCategoriesTree();
    await showHighYieldPage();
}

async function promptRenameHighYieldCategory(catId) {
    await promptRenameCategory(catId);
    await fetchCategoriesTree();
    await showHighYieldPage();
}

async function promptDeleteHighYieldCategory(catId) {
    await promptDeleteCategory(catId);
    await fetchCategoriesTree();
    await showHighYieldPage();
}

async function showHighYieldAdmin() {
    const root = await getHighYieldRoot();
    if (!root) return;

    openCategoryById(root.id);
}
// --------------------------
// ADMIN – CATEGORIES
// --------------------------
async function promptAddSubcategory(parentId) {
    if (!currentUser || currentUser.role !== "admin") return;
    const parent = getCategoryById(parentId);
    const name = prompt(
        `Add new subcategory under "${parent ? parent.name : "category"}":`
    );
    if (!name) return;

    try {
        await api("/api/category", {
            method: "POST",
            body: JSON.stringify({ name, parent_id: parentId }),
        });
        await fetchCategoriesTree();
        openCategoryById(parentId);
    } catch (err) {
        alert("Error creating subcategory: " + err.message);
    }
}

async function promptRenameCategory(catId) {
    if (!currentUser || currentUser.role !== "admin") return;
    const cat = getCategoryById(catId);
    const name = prompt("New name:", cat ? cat.name : "");
    if (!name) return;

    try {
        await api(`/api/category/${catId}`, {
            method: "PUT",
            body: JSON.stringify({ name }),
        });
        await fetchCategoriesTree();
        const parentId = cat.parent_id || catId;
        if (parentId) openCategoryById(parentId);
    } catch (err) {
        alert("Error renaming category: " + err.message);
    }
}

async function promptDeleteCategory(catId) {
    if (!currentUser || currentUser.role !== "admin") return;
    const cat = getCategoryById(catId);
    if (!cat) return;

    if (
        !confirm(
            `Delete category "${cat.name}"? You must move/delete its content first.`
        )
    )
        return;

    try {
        const res = await api(`/api/category/${catId}`, { method: "DELETE" });
        if (res.message) alert(res.message);
        await fetchCategoriesTree();
        if (cat.parent_id) openCategoryById(cat.parent_id);
        else showManageCategories();
    } catch (err) {
        alert("Error deleting category: " + err.message);
    }
}

// stubs for the admin buttons on the 3 big home cards
async function addSubcategory(rootName) {
    if (!currentUser || currentUser.role !== "admin") return;
    if (!flatCategories.length) {
        await fetchCategoriesTree();
    }
    const root = flatCategories.find(
        (c) => !c.parent_id && c.name === rootName
    );
    if (!root) {
        alert("Root category not found yet, try reloading page.");
        return;
    }
    promptAddSubcategory(root.id);
}

function editCategory(rootName) {
    alert(
        "Editing the 3 main root categories is disabled. You can only edit their subcategories."
    );
}

// --------------------------
// ADMIN – NOTES
// --------------------------
function fillNoteFormSelects(preselectedCategoryId = null) {
    const rootSelect = elements.noteFormCategory;
    const subSelect = elements.noteFormSubcategory;
    if (!rootSelect || !subSelect) return;

    rootSelect.innerHTML = `<option value="">Select Category</option>`;
    subSelect.innerHTML = `<option value="">Select Subcategory</option>`;

    const roots = flatCategories.filter((c) => !c.parent_id);
    roots.forEach((r) => {
        const opt = document.createElement("option");
        opt.value = r.id;
        opt.textContent = r.name;
        rootSelect.appendChild(opt);
    });

    function populateSubs(rootId, selectedLeafId = null) {
        subSelect.innerHTML = `<option value="">Select Subcategory</option>`;
        if (!rootId) return;
        const descendants = getDescendantsOf(parseInt(rootId, 10));
        descendants.forEach((c) => {
            const opt = document.createElement("option");
            opt.value = c.id;
            opt.textContent = c.path.replace(/^.+ :: /, "");
            subSelect.appendChild(opt);
        });
        if (selectedLeafId) {
            subSelect.value = selectedLeafId;
        }
    }

    rootSelect.onchange = () => {
        populateSubs(rootSelect.value);
    };

    if (preselectedCategoryId) {
        const root = getRootForCategory(preselectedCategoryId);
        if (root) {
            rootSelect.value = root.id;
            populateSubs(root.id, preselectedCategoryId);
        }
    }
}

function showAddNote(categoryId = null) {
    if (!currentUser || currentUser.role !== "admin") {
        alert("Admin only");
        return;
    }

    switchView("addNote");

    editingNoteId = null;
    hasUnsavedChanges = false;

    qs("addNoteTitle").textContent = "Add New Note";

    elements.noteFormTitle.value = "";
    elements.noteFormContent.innerHTML = "";

    const sources = qs("noteFormSources");
    const tags = qs("noteFormTags");

    if (sources) sources.value = "";
    if (tags) tags.value = "";

    fillNoteFormSelects(categoryId);

    hasUnsavedChanges = false;
}

function formatText(cmd) {
    document.execCommand(cmd, false, null);
    elements.noteFormContent.focus();
}

function insertHeading() {
  const editor = elements.noteFormContent;
  if (!editor) return;

  const sel = window.getSelection();
  if (!sel.rangeCount) return;

  const range = sel.getRangeAt(0);

  // If selection is outside editor, focus editor and insert at end
  if (!editor.contains(range.commonAncestorContainer)) {
    editor.focus();
  }

  const selectedText = sel.toString().trim();

  // If user selected text -> wrap it as a heading block
  if (selectedText) {
    document.execCommand(
      "insertHTML",
      false,
      `<div class="heading-block"><div class="main-heading">${escapeHtml(selectedText)}</div></div><p><br></p>`
    );
  } else {
    // No selection -> create an empty heading that user can type into
    document.execCommand(
      "insertHTML",
      false,
      `<div class="heading-block"><div class="main-heading" contenteditable="true">Heading</div></div><p><br></p>`
    );
  }

  editor.focus();
}

// DOMPurify is vendored at the start of this file; rich text is never rendered raw.
function sanitizeRichText(html) {
    if (!window.DOMPurify || !window.DOMPurify.isSupported) {
        return escapeHtml(String(html ?? ""));
    }
    const clean = window.DOMPurify.sanitize(String(html ?? ""), {
        USE_PROFILES: {html: true},
        FORBID_TAGS: ["iframe", "object", "embed", "form", "input", "button", "select",
                      "textarea", "style", "link", "meta", "base", "template"],
        FORBID_ATTR: ["id", "name", "srcset", "formaction", "ping"],
        ADD_ATTR: ["target", "contenteditable"],
        ALLOW_DATA_ATTR: false,
        SANITIZE_NAMED_PROPS: true,
        RETURN_DOM_FRAGMENT: true
    });
    for (const el of clean.querySelectorAll("*")) {
        const style = el.getAttribute("style");
        if (style && /(?:url\s*\(|@import|expression\s*\(|behavior\s*:|\\|--)/i.test(style)) {
            el.removeAttribute("style");
        }
        if (el.tagName === "IMG") {
            const url = el.getAttribute("src") || "";
            if (/^data:/i.test(url) && !/^data:image\/(?:png|jpeg|gif|webp|bmp);base64,[a-z0-9+/=]+$/i.test(url)) {
                el.removeAttribute("src");
            }
        }
        if (el.tagName === "A") {
            el.setAttribute("rel", "noopener noreferrer");
        }
    }
    const container = document.createElement("div");
    container.appendChild(clean);
    // Re-sanitize after serializing a DOM fragment; no risky DOMPurify modes are used.
    return window.DOMPurify.sanitize(container.innerHTML, {
        USE_PROFILES: {html: true},
        FORBID_TAGS: ["iframe", "object", "embed", "form", "input", "button", "select",
                      "textarea", "style", "link", "meta", "base", "template"],
        FORBID_ATTR: ["id", "name", "srcset", "formaction", "ping"],
        ADD_ATTR: ["target", "contenteditable"],
        ALLOW_DATA_ATTR: false, SANITIZE_NAMED_PROPS: true
    });
}
function safeExternalUrl(value, image = false) {
    if (!value || !String(value).trim()) return null;
    try {
        const url = new URL(value, window.location.href);
        if (url.protocol === "https:" || (!image && url.protocol === "mailto:")) return url.href;
    } catch (_) {}
    return null;
}

// helper (safe for headings)
function escapeHtml(str) {
  return String(str ?? "").replace(/[&<>"']/g, (m) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  }[m]));
}


function insertSubHeading() {
  const text = prompt("Sub-heading text:");
  if (!text) return;

  styledSectionCounter = 1;
    
  const editor = elements.noteFormContent;
  const sel = window.getSelection();
  if (!sel.rangeCount) return;

  // Find nearest heading-block before cursor
  const range = sel.getRangeAt(0);
  let node = range.startContainer;

  // walk up to element
  if (node.nodeType === 3) node = node.parentElement;

  // Search for previous heading-block in DOM order
  let headingBlock = node.closest(".heading-block");

  // If not inside a heading-block, find the last heading-block before cursor
  if (!headingBlock) {
    const all = Array.from(editor.querySelectorAll(".heading-block"));
    headingBlock = all.reverse().find(hb => {
      try {
        return hb.compareDocumentPosition(node) & Node.DOCUMENT_POSITION_FOLLOWING;
      } catch(e){ return false; }
    });
  }

  // If still none, create a heading first
  if (!headingBlock) {
    document.execCommand("insertHTML", false, `<div class="heading-block"><div class="main-heading">Heading</div></div>`);
    headingBlock = editor.querySelector(".heading-block:last-of-type");
  }

  const block = document.createElement("div");
  block.className = "subheading-block";
  block.innerHTML = `
    <div class="subheading-title">${escapeHtml(text)}</div>
    <div class="subheading-body"><p><br></p></div>
  `;

  headingBlock.appendChild(block);

  // Move caret inside the subheading body
  const body = block.querySelector(".subheading-body");
  placeCaretAtStart(body);

  editor.focus();
}

function placeCaretAtStart(el) {
  const range = document.createRange();
  const sel = window.getSelection();
  range.selectNodeContents(el);
  range.collapse(true);
  sel.removeAllRanges();
  sel.addRange(range);
}

function isInsideSubheadingBody() {
  const sel = window.getSelection();
  if (!sel.rangeCount) return null;
  let node = sel.getRangeAt(0).startContainer;
  if (node.nodeType === 3) node = node.parentElement;
  return node ? node.closest(".subheading-body") : null;
}

function moveCaretAfter(element) {
  const range = document.createRange();
  const sel = window.getSelection();
  range.setStartAfter(element);
  range.collapse(true);
  sel.removeAllRanges();
  sel.addRange(range);
}

function isEffectivelyEmpty(el) {
  // empty if only <br> or whitespace
  const text = el.textContent.replace(/\u00A0/g, " ").trim();
  const hasNonEmptyText = text.length > 0;
  const hasMedia = el.querySelector("img, table");
  return !hasNonEmptyText && !hasMedia;
}

function initSubheadingLineBehavior() {
  const editor = elements.noteFormContent;
  if (!editor) return;

  editor.addEventListener("keydown", (e) => {
    const body = isInsideSubheadingBody();
    if (!body) return;

    // SHIFT+ENTER => end the subheading (stop line)
    if (e.key === "Enter" && e.shiftKey) {
      e.preventDefault();
      const subBlock = body.closest(".subheading-block");
      if (!subBlock) return;

      // insert a clean paragraph after the subheading block and move caret there
      subBlock.insertAdjacentHTML("afterend", `<p><br></p>`);
      moveCaretAfter(subBlock);
      document.execCommand("insertHTML", false, `<br>`); // ensures visible caret line
      return;
    }

    // ENTER twice on empty line => end the subheading
    if (e.key === "Enter" && !e.shiftKey) {
      // If current body looks empty-ish, and user presses Enter again, end block
      // We detect: caret is in an empty paragraph inside subheading body
      const currentP = (window.getSelection().rangeCount ? window.getSelection().getRangeAt(0).startContainer : null);
      let pEl = currentP && currentP.nodeType === 3 ? currentP.parentElement : currentP;
      if (pEl && pEl.nodeType === 1) pEl = pEl.closest("p");

      if (pEl && pEl.closest(".subheading-body") && isEffectivelyEmpty(pEl)) {
        // If the previous sibling paragraph is also empty => that's "double enter"
        const prev = pEl.previousElementSibling;
        if (prev && prev.tagName === "P" && isEffectivelyEmpty(prev)) {
          e.preventDefault();
          const subBlock = body.closest(".subheading-block");
          if (!subBlock) return;

          subBlock.insertAdjacentHTML("afterend", `<p><br></p>`);
          moveCaretAfter(subBlock);
        }
      }
    }
  });
}

function initTabBulletBehavior() {
  const editor = elements.noteFormContent;
  if (!editor) return;

  editor.addEventListener("keydown", (e) => {
    if (e.key !== "Tab") return;

    // Let Cmd/Ctrl + Tab be used for the numbered box shortcut
    if (e.metaKey || e.ctrlKey) return;

    // Only affect the editor
    const sel = window.getSelection();
    if (!sel.rangeCount) return;
    const range = sel.getRangeAt(0);
    if (!editor.contains(range.commonAncestorContainer)) return;

    e.preventDefault();

    const li = (range.startContainer.nodeType === 3 ? range.startContainer.parentElement : range.startContainer)
      .closest("li");

    if (li) {
      // already in a list -> indent/outdent like Word
      document.execCommand(e.shiftKey ? "outdent" : "indent", false, null);
      return;
    }

    // not in list -> create bullet list (Tab makes first bullet)
    document.execCommand("insertUnorderedList", false, null);

    // If Shift+Tab on a fresh bullet, outdent immediately
    if (e.shiftKey) document.execCommand("outdent", false, null);
  });
}

function initEditorShortcuts() {
  const editor = elements.noteFormContent;
  if (!editor) return;

  editor.addEventListener("keydown", (e) => {
    const isCmdOrCtrl = e.metaKey || e.ctrlKey;

    if (!isCmdOrCtrl) return;

    // Cmd/Ctrl + H = main heading
    if (e.key.toLowerCase() === "h") {
      e.preventDefault();
      insertHeading();
    }

      
    // Cmd/Ctrl + S = subheading
    if (e.key.toLowerCase() === "s") {
      e.preventDefault();
      applyStyledSectionTitle();
    }
  
  });
}


function insertList() {
    document.execCommand("insertUnorderedList", false, null);
}

function insertLink() {
    const url = safeExternalUrl(prompt("URL:") || "");
    if (!url) { alert("Use an HTTPS or mailto link."); return; }
    const text = prompt("Link text:") || url;
    document.execCommand(
        "insertHTML",
        false,
        `<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(text)}</a>`
    );
}

const SAVED_COLORS_KEY = "clinicalrootsSavedTextColors";
const MAX_SAVED_COLORS = 8;

function getSavedColors() {
    try {
        return JSON.parse(localStorage.getItem(SAVED_COLORS_KEY)) || [];
    } catch (e) {
        return [];
    }
}

function setSavedColors(colors) {
    localStorage.setItem(SAVED_COLORS_KEY, JSON.stringify(colors));
}

function toggleColorPicker() {
    saveEditorSelection();

    const panel = qs("colorPickerPanel");
    if (!panel) return;

    panel.classList.toggle("hidden");
    renderSavedColors();
}
function previewPickedColor(color) {
    const picker = qs("textColorPicker");
    if (picker) picker.value = color;
}

function applyPickedColor(color = null) {
    const picked = color || qs("textColorPicker")?.value;

    if (!picked) return;

    restoreEditorSelection();

    document.execCommand("foreColor", false, picked);

    savedEditorSelectionRange = null;
    hasUnsavedChanges = true;

    if (elements.noteFormContent) {
        elements.noteFormContent.focus();
    }
}

function savePickedColor() {
    const picked = qs("textColorPicker")?.value;

    if (!picked) return;

    let colors = getSavedColors();

    // Remove duplicate first, so saving an existing color moves it to the front
    colors = colors.filter((c) => c.toLowerCase() !== picked.toLowerCase());

    colors.unshift(picked);

    if (colors.length > MAX_SAVED_COLORS) {
        colors = colors.slice(0, MAX_SAVED_COLORS);
    }

    setSavedColors(colors);
    renderSavedColors();
}

function renderSavedColors() {
    const bar = qs("savedColorsBar");
    if (!bar) return;

    const colors = getSavedColors();

    if (!colors.length) {
        bar.innerHTML = `<span class="saved-color-empty">No saved colors yet</span>`;
        return;
    }

    bar.innerHTML = "";

    colors.forEach((color) => {
        const swatch = document.createElement("button");
        swatch.type = "button";
        swatch.className = "saved-color-swatch";
        swatch.style.backgroundColor = color;
        swatch.title = color;

        swatch.onclick = () => {
            previewPickedColor(color);
            applyPickedColor(color);
        };

        bar.appendChild(swatch);
    });
}

// Keep the old function name so any old onclick still works
function changeTextColor() {
    toggleColorPicker();
}

function insertArrow() {
    const arrow = prompt("add arrow: ⟶ , ⮕ ", "⮕ , ⟶");
    if (!arrow) return;
    document.execCommand("insertText", false, arrow + " ");
}

let currentFontMode = "default"; // "default" | "times"

function toggleFont() {
    currentFontMode = currentFontMode === "default" ? "times" : "default";

    // execCommand uses limited font names, Times New Roman usually works as "Times New Roman"
    const font = currentFontMode === "times" ? "Times New Roman" : "Arial";

    // Apply to selected text (or affects typing at caret)
    document.execCommand("fontName", false, font);
    elements.noteFormContent.focus();
}

function changeWritingSize(size) {
    if (!size) return;

    const editor = elements.noteFormContent;
    if (!editor) return;

    restoreEditorSelection();

    const selection = window.getSelection();

    if (!selection.rangeCount) return;

    const range = selection.getRangeAt(0);

    if (!editor.contains(range.commonAncestorContainer)) return;

    if (!selection.isCollapsed) {
        const selectedContent = range.extractContents();

        const span = document.createElement("span");
        span.style.fontSize = size;
        span.appendChild(selectedContent);

        range.insertNode(span);

        range.setStartAfter(span);
        range.collapse(true);
        selection.removeAllRanges();
        selection.addRange(range);

        savedEditorSelectionRange = null;
        hasUnsavedChanges = true;
        editor.focus();
        return;
    }

    document.execCommand(
        "insertHTML",
        false,
        `<span style="font-size:${size};">&#8203;</span>`
    );

    hasUnsavedChanges = true;
    editor.focus();
}

function toggleSectionTitlePanel() {
    saveEditorSelection();

    const panel = qs("sectionTitlePanel");
    if (!panel) return;

    panel.classList.toggle("hidden");

    const input = qs("sectionTitleNumberInput");
    if (input) setTimeout(() => input.focus(), 0);
}

function openSectionNumberEdit(numberElement) {
    const savedScrollY = window.scrollY;
    const savedScrollX = window.scrollX;

    activeSectionNumberElement = numberElement;

    const panel = qs("sectionTitlePanel");
    const input = qs("sectionTitleNumberInput");

    if (!panel || !input) return;

    input.value = numberElement.textContent.trim();

    panel.classList.remove("hidden");

    requestAnimationFrame(() => {
        try {
            input.focus({ preventScroll: true });
        } catch (e) {
            input.focus();
        }

        input.select();

        window.scrollTo(savedScrollX, savedScrollY);
    });
}

function applyStyledSectionTitle() {
    const editor = elements.noteFormContent;
    if (!editor) return;

    const numberInput = qs("sectionTitleNumberInput");
    const panel = qs("sectionTitlePanel");

    // If admin double-clicked an existing number box, edit that number
    if (activeSectionNumberElement) {
        const rawNumber = numberInput ? numberInput.value.trim() : "";

        if (!rawNumber) {
            alert("Please enter a number or label.");
            return;
        }

        activeSectionNumberElement.textContent = rawNumber;

        const numericValue = parseInt(rawNumber, 10);

        if (!isNaN(numericValue)) {
            styledSectionCounter = numericValue + 1;
        }

        activeSectionNumberElement = null;

        if (numberInput) numberInput.value = "";
        if (panel) panel.classList.add("hidden");

        hasUnsavedChanges = true;

        try {
            editor.focus({ preventScroll: true });
        } catch (e) {
            editor.focus();
        }

        return;
    }

    // Normal click: insert number box at cursor.
    // If text is selected, put the number before the selected text.
    restoreEditorSelection();

    const selection = window.getSelection();
    const currentNumber = styledSectionCounter;
    styledSectionCounter++;

    let selectedText = "";

    if (selection.rangeCount) {
        selectedText = selection.toString().trim();
    }

    let html = "";

    if (selectedText) {
        html = `
            <span class="styled-section-number" contenteditable="true">${currentNumber}</span>
            <span class="styled-section-text">${escapeHtml(selectedText)}</span>&nbsp;
        `;
    } else {
        html = `
            <span class="styled-section-number" contenteditable="true">${currentNumber}</span>&nbsp;
        `;
    }

    document.execCommand("insertHTML", false, html);

    if (numberInput) numberInput.value = "";
    if (panel) panel.classList.add("hidden");

    savedEditorSelectionRange = null;
    hasUnsavedChanges = true;

    try {
        editor.focus({ preventScroll: true });
    } catch (e) {
        editor.focus();
    }
}

function insertImage() {
    const choice = prompt("Type 1 for image URL, or 2 to upload from device:");

    if (choice === "1") {
        const url = safeExternalUrl(prompt("Image URL:") || "", true);
        if (!url) { alert("Use an HTTPS image URL."); return; }

        const alt = prompt("Description:") || "";

        document.execCommand(
            "insertHTML",
            false,
            `<img src="${escapeHtml(url)}" alt="${escapeHtml(alt)}" style="max-width:100%;height:auto;">`
        );

        return;
    }

    if (choice === "2") {
        const input = qs("imageUploadInput");
        if (input) input.click();
        return;
    }

    alert("Invalid choice.");
}

function handleImageUpload(event) {
    const file = event.target.files[0];
    if (!file) return;

    if (!["image/png", "image/jpeg", "image/gif", "image/webp", "image/bmp"].includes(file.type)) {
        alert("Please upload an image file.");
        return;
    }

    const reader = new FileReader();

    reader.onload = function(e) {
        document.execCommand(
            "insertHTML",
            false,
            `<img src="${escapeHtml(e.target.result)}" alt="Uploaded image" style="max-width:100%;height:auto;">`
        );
    };

    reader.readAsDataURL(file);

    event.target.value = "";
}

// ==========================
// UNSAVED CHANGES WARNING
// ==========================

function initUnsavedChangesWarning() {

    const editor = elements.noteFormContent;
    const title = elements.noteFormTitle;

    if (editor) {
        editor.addEventListener("input", () => {
            hasUnsavedChanges = true;
        });
    }

    if (title) {
        title.addEventListener("input", () => {
            hasUnsavedChanges = true;
        });
    }

    // Browser/tab close warning
    window.addEventListener("beforeunload", (e) => {

        if (!hasUnsavedChanges) return;

        e.preventDefault();
        e.returnValue = "";

    });
}

// Custom warning before leaving editor pages
function confirmLeaveEditor() {

    if (!hasUnsavedChanges) return true;

    return confirm(
        "You sure u dont want to save it zainy? 😭"
    );
}

function initCleanPasteBehavior() {
  const editor = elements.noteFormContent;
  if (!editor) return;

  editor.addEventListener("paste", (e) => {
    e.preventDefault();

    const text = (e.clipboardData || window.clipboardData).getData("text/plain");

    document.execCommand(
      "insertHTML",
      false,
      `<span style="color:#000000; font-family: inherit;">${escapeHtml(text).replace(/\n/g, "<br>")}</span>`
    );
  });
}

function insertKeyConcept() {
  const editor = elements.noteFormContent;
  if (!editor) return;

  const html = `
<div class="key-concept-card">
<div class="key-concept-toggle">💡 Key Concept: <span contenteditable="true">What is this?</span> ⌄</div>

<div class="key-concept-popup">
<div class="key-concept-title" contenteditable="true">Key Concept</div>

<div contenteditable="true">

</div>

</div>
</div>

<p><br></p>
`;

  document.execCommand("insertHTML", false, html);
  editor.focus();
}


async function saveNote(isDraft) {
    if (!currentUser || currentUser.role !== "admin") {
        alert("Admin only");
        return;
    }

    const title = elements.noteFormTitle.value.trim();
    const content = sanitizeRichText(elements.noteFormContent.innerHTML).trim();
    const leafId = elements.noteFormSubcategory.value;

    const categoryId = leafId || null;

    if (!title || !content || !categoryId) {
        alert("Title, content and subcategory are required.");
        return;
    }

    const payload = {
        title,
        content,
        category: parseInt(categoryId, 10),
        is_draft: !!isDraft,
    };

    try {
        if (editingNoteId) {
            await api(`/api/note/${editingNoteId}`, {
                method: "PUT",
                body: JSON.stringify(payload),
            });

            alert("Note updated.");
        } else {
            await api("/api/note", {
                method: "POST",
                body: JSON.stringify(payload),
            });

            alert(isDraft ? "Draft saved." : "Note published.");
        }

        hasUnsavedChanges = false;

        await fetchCategoriesTree();
        showAdminDashboard();
    } catch (err) {
        alert("Error saving note: " + err.message);
    }
}

async function showAdminNotes(status) {
    if (!currentUser || currentUser.role !== "admin") {
        alert("Admin only");
        return;
    }

    switchView("adminNotes");

    const titleEl = qs("adminNotesTitle");
    const descEl = qs("adminNotesDescription");
    if (status === "published") {
        titleEl.textContent = "Published Notes";
        descEl.textContent = "View and edit published content.";
    } else if (status === "drafts") {
        titleEl.textContent = "Draft Notes";
        descEl.textContent = "Notes saved as draft (not visible to users).";
    } else {
        titleEl.textContent = "Recycle Bin";
        descEl.textContent =
            "Recently deleted notes. You can restore or permanently delete them.";
    }

    try {
        const notes = await api(`/api/admin/notes?status=${status}`);
        adminNoteCache = {};
        notes.forEach((n) => {
            adminNoteCache[n.id] = n;
        });

        const container = elements.adminNotesContainer;
        container.innerHTML = "";

        if (!notes.length) {
            container.innerHTML =
                '<div class="empty-state"><div class="empty-state-icon">📝</div><p>No notes in this section yet.</p></div>';
            return;
        }

        notes.forEach((n) => {
            const cat = getCategoryById(n.category_id);
            const catPath = cat ? cat.path : "(no category)";

            const card = document.createElement("div");
            card.className = "note-item";

            let actionsHtml = "";

            if (status === "bin") {
                actionsHtml = `
                    <div>
                        <button class="btn btn-secondary" onclick="event.stopPropagation(); restoreNote(${n.id})">Restore</button>
                        <button class="btn btn-danger" onclick="event.stopPropagation(); hardDeleteNote(${n.id})">Delete forever</button>
                    </div>
                `;
            } else {
                actionsHtml = `
                    <div>
                        <button class="btn btn-primary" onclick="event.stopPropagation(); editNote(${n.id})">Edit</button>
                        <button class="btn btn-danger" onclick="event.stopPropagation(); softDeleteNote(${n.id})">Delete</button>
                    </div>
                `;
            }

            card.innerHTML = `
                <div class="note-info">
                    <h4>${escapeHtml(n.title)}</h4>
                    <div class="note-meta">${escapeHtml(catPath)}</div>
                    <div class="note-views">${n.views} views · ${
                n.is_published ? "Published" : "Draft"
            }</div>
                </div>
                ${actionsHtml}
            `;

            container.appendChild(card);
        });
    } catch (err) {
        alert("Error loading admin notes: " + err.message);
    }
}

function editNote(id) {
    const note = adminNoteCache[id];
    if (!note) return;

    editingNoteId = id;
    switchView("addNote");
    qs("addNoteTitle").textContent = "Edit Note";

    elements.noteFormTitle.value = note.title;
    elements.noteFormContent.innerHTML = sanitizeRichText(note.content);

    hasUnsavedChanges = false;

    fillNoteFormSelects(note.category_id);
}

async function softDeleteNote(id) {
    const note = adminNoteCache[id];
    if (!note) return;
    if (
        !confirm(
            `Send "${note.title}" to the bin? You can restore it later from Recycle Bin.`
        )
    )
        return;

    try {
        await api(`/api/note/${id}`, { method: "DELETE" });
        alert("Note moved to bin.");
        showAdminNotes("published");
    } catch (err) {
        alert("Error deleting note: " + err.message);
    }
}

async function restoreNote(id) {
    const note = adminNoteCache[id];
    if (!note) return;
    if (!confirm(`Restore "${note.title}"?`)) return;

    try {
        await api(`/api/note/${id}/restore`, { method: "POST" });
        alert("Note restored.");
        showAdminNotes("bin");
    } catch (err) {
        alert("Error restoring note: " + err.message);
    }
}

async function hardDeleteNote(id) {
    const note = adminNoteCache[id];
    if (!note) return;

    if (
        !confirm(
            `Permanently delete "${note.title}"? This cannot be undone.`
        )
    )
        return;
    if (!confirm("Really sure? This is the final confirmation.")) return;

    try {
        await api(`/api/note/${id}/hard_delete`, { method: "DELETE" });
        alert("Note permanently deleted.");
        showAdminNotes("bin");
    } catch (err) {
        alert("Error permanently deleting note: " + err.message);
    }
}

// --------------------------
// ADMIN – STATS & DASHBOARD
// --------------------------
async function fetchAdminStats() {
    try {
        const stats = await api("/api/admin_stats");
        elements.publishedCount.textContent = stats.total_notes;
        elements.draftsCount.textContent = stats.draft_notes;
        elements.deletedCount.textContent = stats.deleted_notes;
        elements.totalViews.textContent = stats.total_views;
    } catch (err) {
        console.error("Admin stats error:", err);
    }
}

async function fetchTopNotes() {
    try {
        await api("/api/note_views");
    } catch (err) {
        console.error("Top notes error:", err);
    }
}

async function showAdminDashboard() {
    if (!currentUser || currentUser.role !== "admin") {
        alert("Admin only.");
        return;
    }
    switchView("admin");
    await fetchCategoriesTree();
    await fetchAdminStats();
}

// change-password endpoint (you still need to add it in Flask)
async function changeAdminPassword() {
    if (!currentUser || currentUser.role !== "admin") {
        alert("Admin only.");
        return;
    }
    const oldPw = prompt("Enter current password:");
    if (!oldPw) return;
    const newPw = prompt("Enter new password:");
    if (!newPw) return;

    try {
        const state = await api("/api/admin/mfa/status");
        const mfa_code = state.enabled ? prompt("Authenticator or unused recovery code:") : "";
        if (state.enabled && !mfa_code) return;
        const res = await api("/api/admin/change_password", {
            method: "POST",
            body: JSON.stringify({ old_password: oldPw, new_password: newPw, mfa_code }),
        });
        alert(res.message || "Password changed.");
        handleLogout(false);
        openLogin();
    } catch (err) {
        alert("Error changing password: " + err.message);
    }
}

// --------------------------
// ABOUT / TOOLS (client-side editing only)
// --------------------------
function editAboutContent() {
    if (!currentUser || currentUser.role !== "admin") return;
    const modal = qs("aboutEditorModal");
    const editor = qs("aboutEditor");
    const aboutContent = qs("aboutContent");
    editor.innerHTML = sanitizeRichText(aboutContent.innerHTML);
    modal.style.display = "block";
}

function closeAboutEditor() {
    const modal = qs("aboutEditorModal");
    if (modal) modal.style.display = "none";
}

function formatAboutText(cmd) {
    document.execCommand(cmd, false, null);
    qs("aboutEditor").focus();
}

function insertAboutHeading() {
    const text = prompt("Heading text:");
    if (!text) return;
    document.execCommand("insertHTML", false, `<h3>${escapeHtml(text)}</h3>`);
}

function insertAboutList() {
    document.execCommand("insertUnorderedList", false, null);
}

function insertAboutLink() {
    const url = safeExternalUrl(prompt("URL:") || "");
    if (!url) { alert("Use an HTTPS or mailto link."); return; }
    const text = prompt("Link text:") || url;
    document.execCommand(
        "insertHTML",
        false,
        `<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(text)}</a>`
    );
}

function saveAboutContent() {
    const editor = qs("aboutEditor");
    const aboutContent = qs("aboutContent");
    aboutContent.innerHTML = sanitizeRichText(editor.innerHTML);
    closeAboutEditor();
    alert("About page updated for this session. (Not stored in DB yet.)");
}

function editToolsContent() {
    if (!currentUser || currentUser.role !== "admin") return;
    alert("Tools page editing persistence is not wired yet – coming later!");
}

// --------------------------
// NAV / VIEW HELPERS
// --------------------------
function hideAllPages() {
    document.querySelectorAll(".page").forEach((p) => p.classList.add("hidden"));
}

function switchView(name) {
    const currentlyEditingNote =
    !elements.pages.addNote.classList.contains("hidden");

if (
    currentlyEditingNote &&
    hasUnsavedChanges &&
    name !== "addNote"
) {
    const ok = confirmLeaveEditor();

    if (!ok) return;
}
    
  hideAllPages();
  const pageEl = elements.pages[name];

  if (!pageEl) {
    console.error("❌ switchView missing page:", name, elements.pages);

    // Never blank screen again:
    elements.pages.home?.classList.remove("hidden");

    // Visible error banner on screen
    document.body.insertAdjacentHTML(
      "afterbegin",
      `<div style="position:fixed;top:80px;left:0;right:0;z-index:9999;background:#ffeded;color:#7a0000;padding:10px 14px;border-bottom:1px solid #ffb3b3;font-family:sans-serif;">
        Missing page element for <b>${escapeHtml(name)}</b>. Check the HTML id and elements.pages mapping.
      </div>`
    );
    return;
  }

  pageEl.classList.remove("hidden");
}



function showHome() {
    switchView("home");      // no more dynamic fetch here
}


function showLibrary() {
  switchView("library");

  fetchAndRenderTopCategories().catch(err => {
    console.error("❌ Library load failed:", err);
    const grid = qs("subcategoriesGrid");
    if (grid) {
      grid.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">⚠️</div>
          <p>Could not load categories.</p>
          <p style="font-size:0.9rem;opacity:0.8;">${escapeHtml(err.message)}</p>
        </div>
      `;
    }
  });
}


function showTools() {
    switchView("tools");
}

function showIA() {
    switchView("ia");
}

function showAbout() {
    switchView("about");
}

async function openRootCategory(rootName) {
  if (!flatCategories.length) await fetchCategoriesTree();
  const root = flatCategories.find((c) => !c.parent_id && c.name === rootName);
  if (!root) {
    alert(`Root category "${rootName}" not found.`);
    return;
  }
  showLibrary();
  openCategoryById(root.id);
}


// Manage Categories: show the 3 roots, then drill down with openCategoryById
async function showManageCategories() {
    await fetchCategoriesTree();

    switchView("category");
    qs("categoryTitle").textContent = "Manage Categories";
    qs("categoryDescription").textContent =
        "Click a category to drill down. You can add/edit/delete subcategories (but not the top 3 roots).";

    const subcontainer = qs("subcategoriesContainer");
    subcontainer.innerHTML = "";

    const roots = flatCategories.filter((c) => !c.parent_id);

    roots.forEach((r) => {
        const card = document.createElement("div");
        card.className = "subcategory-card";
        card.onclick = () => openCategoryById(r.id);

        let adminControlsHtml = "";
        if (currentUser && currentUser.role === "admin") {
            adminControlsHtml = `
                <div class="admin-controls">
                    <button class="admin-btn add" title="Add subcategory"
                        onclick="event.stopPropagation(); promptAddSubcategory(${r.id})">
                        <i class="fas fa-plus"></i>
                    </button>
                </div>
            `;
        }

        card.innerHTML = `
            ${adminControlsHtml}
            <h4>${escapeHtml(r.name)}</h4>
        `;
        subcontainer.appendChild(card);
    });
}

function initNoteToolbarFollow() {
    const editorBox = document.querySelector("#addNotePage .note-editor-content-box");
    const toolbar = document.querySelector("#addNotePage .note-main-toolbar");

    if (!editorBox || !toolbar) return;

    let placeholder = document.querySelector("#noteToolbarPlaceholder");

    if (!placeholder) {
        placeholder = document.createElement("div");
        placeholder.id = "noteToolbarPlaceholder";
        toolbar.parentNode.insertBefore(placeholder, toolbar);
    }

    function resetToolbar() {
        toolbar.classList.remove("toolbar-following", "toolbar-stopped");
        toolbar.removeAttribute("style");
        placeholder.style.height = "0px";
    }

    function updateToolbarPosition() {
        const addNotePage = document.getElementById("addNotePage");

        if (!addNotePage || addNotePage.classList.contains("hidden")) {
            resetToolbar();
            return;
        }

        const navbar = document.querySelector(".navbar");
        const topOffset = navbar ? navbar.offsetHeight + 18 : 115;

        const editorRect = editorBox.getBoundingClientRect();
        const placeholderRect = placeholder.getBoundingClientRect();
        const toolbarHeight = toolbar.offsetHeight;

        const editorHasReachedTop = editorRect.top <= topOffset;
        const editorHasEnded = editorRect.bottom <= topOffset + toolbarHeight + 24;

        if (editorHasReachedTop && !editorHasEnded) {
            toolbar.classList.add("toolbar-following");
            toolbar.classList.remove("toolbar-stopped");

            toolbar.style.left = `${placeholderRect.left}px`;
            toolbar.style.width = `${placeholderRect.width}px`;
            toolbar.style.top = `${topOffset}px`;

            placeholder.style.height = `${toolbarHeight}px`;
            return;
        }

        if (editorHasEnded) {
            toolbar.classList.remove("toolbar-following");
            toolbar.classList.add("toolbar-stopped");

            toolbar.style.left = "2rem";
            toolbar.style.right = "2rem";
            toolbar.style.width = "auto";
            toolbar.style.top = `${editorBox.offsetHeight - toolbarHeight - 32}px`;

            placeholder.style.height = `${toolbarHeight}px`;
            return;
        }

        resetToolbar();
    }

    window.addEventListener("scroll", updateToolbarPosition);
    window.addEventListener("resize", updateToolbarPosition);

    if (elements.noteFormContent) {
        elements.noteFormContent.addEventListener("input", updateToolbarPosition);
    }

    updateToolbarPosition();
}
let savedHighYieldGlanceRange = null;

function saveHighYieldGlanceSelection() {
    const editor = qs("highYieldGlanceEditor");
    const selection = window.getSelection();

    if (!editor || !selection.rangeCount) return;

    const range = selection.getRangeAt(0);

    if (editor.contains(range.commonAncestorContainer)) {
        savedHighYieldGlanceRange = range.cloneRange();
    }
}

function restoreHighYieldGlanceSelection() {
    const editor = qs("highYieldGlanceEditor");
    const selection = window.getSelection();

    if (!editor || !savedHighYieldGlanceRange) return false;

    selection.removeAllRanges();
    selection.addRange(savedHighYieldGlanceRange);
    editor.focus();

    return true;
}

function initHighYieldToolbarFollow() {
    function updateHighYieldToolbarPosition() {
        const wrap = document.querySelector(".hy-glance-editor-wrap");
        const toolbar = document.querySelector(".hy-glance-toolbar");

        if (!wrap || !toolbar) return;

        const highYieldPage = qs("highYieldPage");

        if (!highYieldPage || highYieldPage.classList.contains("hidden")) {
            toolbar.classList.remove("hy-toolbar-following", "hy-toolbar-stopped");
            toolbar.removeAttribute("style");
            return;
        }

        let placeholder = document.querySelector("#hyToolbarPlaceholder");

        if (!placeholder) {
            placeholder = document.createElement("div");
            placeholder.id = "hyToolbarPlaceholder";
            toolbar.parentNode.insertBefore(placeholder, toolbar);
        }

        const navbar = document.querySelector(".navbar");
        const topOffset = navbar ? navbar.offsetHeight + 18 : 115;

        const wrapRect = wrap.getBoundingClientRect();
        const placeholderRect = placeholder.getBoundingClientRect();
        const toolbarHeight = toolbar.offsetHeight;

        const hasReachedTop = wrapRect.top <= topOffset;
        const hasEnded = wrapRect.bottom <= topOffset + toolbarHeight + 20;

        if (hasReachedTop && !hasEnded) {
            toolbar.classList.add("hy-toolbar-following");
            toolbar.classList.remove("hy-toolbar-stopped");

            toolbar.style.left = `${placeholderRect.left}px`;
            toolbar.style.width = `${placeholderRect.width}px`;
            toolbar.style.top = `${topOffset}px`;

            placeholder.style.height = `${toolbarHeight}px`;
            return;
        }

        if (hasEnded) {
            toolbar.classList.remove("hy-toolbar-following");
            toolbar.classList.add("hy-toolbar-stopped");

            toolbar.style.left = "0";
            toolbar.style.right = "0";
            toolbar.style.width = "auto";
            toolbar.style.top = `${wrap.offsetHeight - toolbarHeight}px`;

            placeholder.style.height = `${toolbarHeight}px`;
            return;
        }

        toolbar.classList.remove("hy-toolbar-following", "hy-toolbar-stopped");
        toolbar.removeAttribute("style");
        placeholder.style.height = "0px";
    }

    window.addEventListener("scroll", updateHighYieldToolbarPosition);
    window.addEventListener("resize", updateHighYieldToolbarPosition);

    document.addEventListener("input", (e) => {
        if (e.target && e.target.id === "highYieldGlanceEditor") {
            updateHighYieldToolbarPosition();
        }
    });

    document.addEventListener("mouseup", (e) => {
        if (e.target && e.target.closest("#highYieldGlanceEditor")) {
            saveHighYieldGlanceSelection();
        }
    });

    document.addEventListener("keyup", (e) => {
        if (e.target && e.target.closest("#highYieldGlanceEditor")) {
            saveHighYieldGlanceSelection();
        }
    });

    document.addEventListener("mousedown", (e) => {
        const toolbar = e.target.closest(".hy-glance-toolbar");
        if (!toolbar) return;

        if (e.target.closest("button")) {
            e.preventDefault();
            saveHighYieldGlanceSelection();
        }
    });
}
// --------------------------
// BOOT
// --------------------------
document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    updateLoginUI();

    initUnsavedChangesWarning();

    if (elements.loginForm) {
        elements.loginForm.addEventListener("submit", handleLogin);
    }

    const signupForm =
        qs("signupForm");
    
    if (signupForm) {
    
        signupForm.addEventListener(
            "submit",
            handleSignup
        );
    
    }

    window.addEventListener("click", (e) => {
        if (e.target === elements.loginModal) {
            closeLogin();
        }
        const signupModal = qs("signupModal");
        
        if (signupModal &&
            e.target === signupModal
        ) {
    
            closeSignup();
    
        }
    });

    fetchCategoriesTree().catch((err) =>
        console.error("Error fetching categories:", err)
    );

    initSubheadingLineBehavior();
    initTabBulletBehavior();
    initCleanPasteBehavior();
    document.addEventListener("paste", (event) => {
        if (!event.target.closest?.("#highYieldGlanceEditor, #aboutEditor")) return;
        event.preventDefault();
        const text = event.clipboardData?.getData("text/plain") || "";
        document.execCommand("insertText", false, text);
    });
    document.addEventListener("drop", (event) => {
        if (event.target.closest?.("#noteFormContent, #highYieldGlanceEditor, #aboutEditor")) event.preventDefault();
    });
    installMfaUi();
    initEditorShortcuts();
    initToolbarSelectionProtection();
    initNoteToolbarFollow();
    initHighYieldToolbarFollow();
    renderSavedColors();

    if (elements.noteFormContent) {
        elements.noteFormContent.addEventListener("mouseup", saveEditorSelection);
        elements.noteFormContent.addEventListener("keyup", saveEditorSelection);
    
        elements.noteFormContent.addEventListener("dblclick", (e) => {
            const numberBox = e.target.closest(".styled-section-number");
        
            if (!numberBox) return;
        
            e.preventDefault();
            e.stopPropagation();
        
            openSectionNumberEdit(numberBox);
        });
    }

    document.addEventListener("click", (e) => {
        const colorPanel = qs("colorPickerPanel");
        const colorTool = document.querySelector(".color-tool");
    
        if (colorPanel && colorTool && !colorTool.contains(e.target)) {
            colorPanel.classList.add("hidden");
        }
    
        const sectionPanel = qs("sectionTitlePanel");
        const sectionTool = document.querySelector(".section-title-tool");
    
        if (sectionPanel && sectionTool && !sectionTool.contains(e.target)) {
            sectionPanel.classList.add("hidden");
        }
    });
    
    showHome();
    
});
