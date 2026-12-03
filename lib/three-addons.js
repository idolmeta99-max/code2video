var zs=Object.defineProperty;var Hs=(l,e)=>{for(var t in e)zs(l,t,{get:e[t],enumerable:!0})};import{HalfFloatType as qs,NoBlending as Qs,Timer as Ys,Vector2 as Hn,WebGLRenderTarget as Zs}from"three";var we={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};import{ShaderMaterial as zn,UniformsUtils as Xs}from"three";import{BufferGeometry as Gs,Float32BufferAttribute as Fn,OrthographicCamera as js,Mesh as Vs}from"three";var he=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Ws=new js(-1,1,1,-1,0,1),Ut=class extends Gs{constructor(){super(),this.setAttribute("position",new Fn([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Fn([0,2,0,0,2,0],2))}},Ks=new Ut,ve=class{constructor(e){this._mesh=new Vs(Ks,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Ws)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var it=class extends he{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof zn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Xs.clone(e.uniforms),this.material=new zn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new ve(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ot=class extends he{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let i,o;this.inverse?(i=0,o=1):(i=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,i,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},bt=class extends he{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Ot=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Hn);this._width=n.width,this._height=n.height,t=new Zs(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:qs}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new it(we),this.copyPass.material.blending=Qs,this.timer=new Ys}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let i=this.passes[s];if(i.enabled!==!1){if(i.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),i.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),i.needsSwap){if(n){let o=this.renderer.getContext(),a=this.renderer.state.buffers.stencil;a.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),a.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}ot!==void 0&&(i instanceof ot?n=!0:i instanceof bt&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Hn);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};import{Color as Js}from"three";var Bt=class extends he{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Js}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,i;this.overrideMaterial!==null&&(i=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=i),e.autoClear=s}};import{AdditiveBlending as er,Color as jn,HalfFloatType as kt,MeshBasicMaterial as tr,ShaderMaterial as Tt,UniformsUtils as Vn,Vector2 as Ie,Vector3 as at,WebGLRenderTarget as Ft}from"three";import{Color as $s}from"three";var Gn={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new $s(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var lt=class l extends he{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Ie(e.x,e.y):new Ie(256,256),this.clearColor=new jn(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),i=Math.round(this.resolution.y/2);this.renderTargetBright=new Ft(r,i,{type:kt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new Ft(r,i,{type:kt,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new Ft(r,i,{type:kt,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),i=Math.round(i/2)}let o=Gn;this.highPassUniforms=Vn.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Tt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let a=[6,10,14,18,22];r=Math.round(this.resolution.x/2),i=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(a[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Ie(1/r,1/i),r=Math.round(r/2),i=Math.round(i/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new at(1,1,1),new at(1,1,1),new at(1,1,1),new at(1,1,1),new at(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Vn.clone(we.uniforms),this.blendMaterial=new Tt({uniforms:this.copyUniforms,vertexShader:we.vertexShader,fragmentShader:we.fragmentShader,premultipliedAlpha:!0,blending:er,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new jn,this._oldClearAlpha=1,this._basic=new tr,this._fsQuad=new ve(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ie(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let i=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let a=0;a<this.nMips;a++)this._fsQuad.material=this.separableBlurMaterials[a],this.separableBlurMaterials[a].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[a].uniforms.direction.value=l.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[a]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[a].uniforms.colorTexture.value=this.renderTargetsHorizontal[a].texture,this.separableBlurMaterials[a].uniforms.direction.value=l.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[a]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[a];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=i}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(n*n))/n);let s=[],r=[];for(let i=1;i<e;i+=2){let o=t[i],a=i+1<e?t[i+1]:0,c=o+a;s.push((i*o+(i+1)*a)/c),r.push(c)}return new Tt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ie(.5,.5)},direction:{value:new Ie(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Tt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};lt.BlurDirectionX=new Ie(1,0);lt.BlurDirectionY=new Ie(0,1);import{ColorManagement as nr,RawShaderMaterial as sr,UniformsUtils as rr,LinearToneMapping as ir,ReinhardToneMapping as or,CineonToneMapping as ar,AgXToneMapping as lr,ACESFilmicToneMapping as cr,NeutralToneMapping as ur,CustomToneMapping as fr,SRGBTransfer as hr}from"three";var ct={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var zt=class extends he{constructor(){super(),this.isOutputPass=!0,this.uniforms=rr.clone(ct.uniforms),this.material=new sr({name:ct.name,uniforms:this.uniforms,vertexShader:ct.vertexShader,fragmentShader:ct.fragmentShader}),this._fsQuad=new ve(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},nr.getTransfer(this._outputColorSpace)===hr&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ir?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===or?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ar?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===cr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===lr?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ur?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===fr&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};import{HalfFloatType as Wn,NearestFilter as Kn,NoBlending as dr,ShaderMaterial as Xn,UniformsUtils as qn,WebGLRenderTarget as Qn}from"three";var St={name:"AfterimageShader",uniforms:{damp:{value:.96},tOld:{value:null},tNew:{value:null}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float damp;

		uniform sampler2D tOld;
		uniform sampler2D tNew;

		varying vec2 vUv;

		vec4 when_gt( vec4 x, float y ) {

			return max( sign( x - y ), 0.0 );

		}

		void main() {

			vec4 texelOld = texture2D( tOld, vUv );
			vec4 texelNew = texture2D( tNew, vUv );

			texelOld *= damp * when_gt( texelOld, 0.1 );

			gl_FragColor = max(texelNew, texelOld);

		}`};var Ht=class extends he{constructor(e=.96){super(),this.uniforms=qn.clone(St.uniforms),this.damp=e,this.compFsMaterial=new Xn({uniforms:this.uniforms,vertexShader:St.vertexShader,fragmentShader:St.fragmentShader}),this.copyFsMaterial=new Xn({uniforms:qn.clone(we.uniforms),vertexShader:we.vertexShader,fragmentShader:we.fragmentShader,blending:dr,depthTest:!1,depthWrite:!1}),this._textureComp=new Qn(window.innerWidth,window.innerHeight,{magFilter:Kn,type:Wn,depthBuffer:!1}),this._textureOld=new Qn(window.innerWidth,window.innerHeight,{magFilter:Kn,type:Wn,depthBuffer:!1}),this._compFsQuad=new ve(this.compFsMaterial),this._copyFsQuad=new ve(this.copyFsMaterial)}get damp(){return this.uniforms.damp.value}set damp(e){this.uniforms.damp.value=e}render(e,t,n){this.uniforms.tOld.value=this._textureOld.texture,this.uniforms.tNew.value=n.texture,e.setRenderTarget(this._textureComp),this._compFsQuad.render(e),this._copyFsQuad.material.uniforms.tDiffuse.value=this._textureComp.texture,this.renderToScreen?(e.setRenderTarget(null),this._copyFsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(),this._copyFsQuad.render(e));let s=this._textureOld;this._textureOld=this._textureComp,this._textureComp=s}setSize(e,t){this._textureComp.setSize(e,t),this._textureOld.setSize(e,t)}dispose(){this._textureComp.dispose(),this._textureOld.dispose(),this.compFsMaterial.dispose(),this.copyFsMaterial.dispose(),this._compFsQuad.dispose(),this._copyFsQuad.dispose()}};import{Color as pr,HalfFloatType as mr,MeshDepthMaterial as gr,NearestFilter as Yn,NoBlending as xr,RGBADepthPacking as yr,ShaderMaterial as vr,UniformsUtils as br,WebGLRenderTarget as Tr}from"three";var ut={name:"BokehShader",defines:{DEPTH_PACKING:1,PERSPECTIVE_CAMERA:1},uniforms:{tColor:{value:null},tDepth:{value:null},focus:{value:1},aspect:{value:1},aperture:{value:.025},maxblur:{value:.01},nearClip:{value:1},farClip:{value:1e3}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		#include <common>

		varying vec2 vUv;

		uniform sampler2D tColor;
		uniform sampler2D tDepth;

		uniform float maxblur; // max blur amount
		uniform float aperture; // aperture - bigger values for shallower depth of field

		uniform float nearClip;
		uniform float farClip;

		uniform float focus;
		uniform float aspect;

		#include <packing>

		float getDepth( const in vec2 screenPosition ) {
			#if DEPTH_PACKING == 1
			return unpackRGBAToDepth( texture2D( tDepth, screenPosition ) );
			#else
			return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		float getViewZ( const in float depth ) {
			#if PERSPECTIVE_CAMERA == 1
			return perspectiveDepthToViewZ( depth, nearClip, farClip );
			#else
			return orthographicDepthToViewZ( depth, nearClip, farClip );
			#endif
		}


		void main() {

			vec2 aspectcorrect = vec2( 1.0, aspect );

			float viewZ = getViewZ( getDepth( vUv ) );

			float factor = ( focus + viewZ ); // viewZ is <= 0, so this is a difference equation

			vec2 dofblur = vec2 ( clamp( factor * aperture, -maxblur, maxblur ) );

			vec2 dofblur9 = dofblur * 0.9;
			vec2 dofblur7 = dofblur * 0.7;
			vec2 dofblur4 = dofblur * 0.4;

			vec4 col = vec4( 0.0 );

			col += texture2D( tColor, vUv.xy );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15,  0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37,  0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.40,  0.0  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37, -0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15, -0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15,  0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37,  0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37, -0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15, -0.37 ) * aspectcorrect ) * dofblur );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.15,  0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37,  0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37, -0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15, -0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15,  0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37,  0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37, -0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15, -0.37 ) * aspectcorrect ) * dofblur9 );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.40,  0.0  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur7 );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.4,   0.0  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur4 );

			gl_FragColor = col / 41.0;
			gl_FragColor.a = 1.0;

		}`};var Gt=class extends he{constructor(e,t,n){super(),this.scene=e,this.camera=t;let s=n.focus!==void 0?n.focus:1,r=n.aperture!==void 0?n.aperture:.025,i=n.maxblur!==void 0?n.maxblur:1;this._renderTargetDepth=new Tr(1,1,{minFilter:Yn,magFilter:Yn,type:mr}),this._renderTargetDepth.texture.name="BokehPass.depth",this._materialDepth=new gr,this._materialDepth.depthPacking=yr,this._materialDepth.blending=xr;let o=br.clone(ut.uniforms);o.tDepth.value=this._renderTargetDepth.texture,o.focus.value=s,o.aspect.value=t.aspect,o.aperture.value=r,o.maxblur.value=i,o.nearClip.value=t.near,o.farClip.value=t.far,this.materialBokeh=new vr({defines:Object.assign({},ut.defines),uniforms:o,vertexShader:ut.vertexShader,fragmentShader:ut.fragmentShader}),this.uniforms=o,this._fsQuad=new ve(this.materialBokeh),this._oldClearColor=new pr}render(e,t,n){this.scene.overrideMaterial=this._materialDepth,e.getClearColor(this._oldClearColor);let s=e.getClearAlpha(),r=e.autoClear;e.autoClear=!1,e.setClearColor(16777215),e.setClearAlpha(1),e.setRenderTarget(this._renderTargetDepth),e.clear(),e.render(this.scene,this.camera),this.uniforms.tColor.value=n.texture,this.uniforms.nearClip.value=this.camera.near,this.uniforms.farClip.value=this.camera.far,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),e.clear(),this._fsQuad.render(e)),this.scene.overrideMaterial=null,e.setClearColor(this._oldClearColor),e.setClearAlpha(s),e.autoClear=r}setSize(e,t){this.materialBokeh.uniforms.aspect.value=e/t,this._renderTargetDepth.setSize(e,t)}dispose(){this._renderTargetDepth.dispose(),this._materialDepth.dispose(),this.materialBokeh.dispose(),this._fsQuad.dispose()}};import{Vector2 as Sr}from"three";var wr={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new Sr(1/1024,1/512)}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec2 resolution;
		varying vec2 vUv;

		#define EDGE_STEP_COUNT 6
		#define EDGE_GUESS 8.0
		#define EDGE_STEPS 1.0, 1.5, 2.0, 2.0, 2.0, 4.0
		const float edgeSteps[EDGE_STEP_COUNT] = float[EDGE_STEP_COUNT]( EDGE_STEPS );

		float _ContrastThreshold = 0.0312;
		float _RelativeThreshold = 0.063;
		float _SubpixelBlending = 1.0;

		vec4 Sample( sampler2D  tex2D, vec2 uv ) {

			return texture( tex2D, uv );

		}

		float SampleLuminance( sampler2D tex2D, vec2 uv ) {

			return dot( Sample( tex2D, uv ).rgb, vec3( 0.3, 0.59, 0.11 ) );

		}

		float SampleLuminance( sampler2D tex2D, vec2 texSize, vec2 uv, float uOffset, float vOffset ) {

			uv += texSize * vec2(uOffset, vOffset);
			return SampleLuminance(tex2D, uv);

		}

		struct LuminanceData {

			float m, n, e, s, w;
			float ne, nw, se, sw;
			float highest, lowest, contrast;

		};

		LuminanceData SampleLuminanceNeighborhood( sampler2D tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData l;
			l.m = SampleLuminance( tex2D, uv );
			l.n = SampleLuminance( tex2D, texSize, uv,  0.0,  1.0 );
			l.e = SampleLuminance( tex2D, texSize, uv,  1.0,  0.0 );
			l.s = SampleLuminance( tex2D, texSize, uv,  0.0, -1.0 );
			l.w = SampleLuminance( tex2D, texSize, uv, -1.0,  0.0 );

			l.ne = SampleLuminance( tex2D, texSize, uv,  1.0,  1.0 );
			l.nw = SampleLuminance( tex2D, texSize, uv, -1.0,  1.0 );
			l.se = SampleLuminance( tex2D, texSize, uv,  1.0, -1.0 );
			l.sw = SampleLuminance( tex2D, texSize, uv, -1.0, -1.0 );

			l.highest = max( max( max( max( l.n, l.e ), l.s ), l.w ), l.m );
			l.lowest = min( min( min( min( l.n, l.e ), l.s ), l.w ), l.m );
			l.contrast = l.highest - l.lowest;
			return l;

		}

		bool ShouldSkipPixel( LuminanceData l ) {

			float threshold = max( _ContrastThreshold, _RelativeThreshold * l.highest );
			return l.contrast < threshold;

		}

		float DeterminePixelBlendFactor( LuminanceData l ) {

			float f = 2.0 * ( l.n + l.e + l.s + l.w );
			f += l.ne + l.nw + l.se + l.sw;
			f *= 1.0 / 12.0;
			f = abs( f - l.m );
			f = clamp( f / l.contrast, 0.0, 1.0 );

			float blendFactor = smoothstep( 0.0, 1.0, f );
			return blendFactor * blendFactor * _SubpixelBlending;

		}

		struct EdgeData {

			bool isHorizontal;
			float pixelStep;
			float oppositeLuminance, gradient;

		};

		EdgeData DetermineEdge( vec2 texSize, LuminanceData l ) {

			EdgeData e;
			float horizontal =
				abs( l.n + l.s - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.se - 2.0 * l.e ) +
				abs( l.nw + l.sw - 2.0 * l.w );
			float vertical =
				abs( l.e + l.w - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.nw - 2.0 * l.n ) +
				abs( l.se + l.sw - 2.0 * l.s );
			e.isHorizontal = horizontal >= vertical;

			float pLuminance = e.isHorizontal ? l.n : l.e;
			float nLuminance = e.isHorizontal ? l.s : l.w;
			float pGradient = abs( pLuminance - l.m );
			float nGradient = abs( nLuminance - l.m );

			e.pixelStep = e.isHorizontal ? texSize.y : texSize.x;

			if (pGradient < nGradient) {

				e.pixelStep = -e.pixelStep;
				e.oppositeLuminance = nLuminance;
				e.gradient = nGradient;

			} else {

				e.oppositeLuminance = pLuminance;
				e.gradient = pGradient;

			}

			return e;

		}

		float DetermineEdgeBlendFactor( sampler2D  tex2D, vec2 texSize, LuminanceData l, EdgeData e, vec2 uv ) {

			vec2 uvEdge = uv;
			vec2 edgeStep;
			if (e.isHorizontal) {

				uvEdge.y += e.pixelStep * 0.5;
				edgeStep = vec2( texSize.x, 0.0 );

			} else {

				uvEdge.x += e.pixelStep * 0.5;
				edgeStep = vec2( 0.0, texSize.y );

			}

			float edgeLuminance = ( l.m + e.oppositeLuminance ) * 0.5;
			float gradientThreshold = e.gradient * 0.25;

			vec2 puv = uvEdge + edgeStep * edgeSteps[0];
			float pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
			bool pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !pAtEnd; i++ ) {

				puv += edgeStep * edgeSteps[i];
				pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
				pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			}

			if ( !pAtEnd ) {

				puv += edgeStep * EDGE_GUESS;

			}

			vec2 nuv = uvEdge - edgeStep * edgeSteps[0];
			float nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
			bool nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !nAtEnd; i++ ) {

				nuv -= edgeStep * edgeSteps[i];
				nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
				nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			}

			if ( !nAtEnd ) {

				nuv -= edgeStep * EDGE_GUESS;

			}

			float pDistance, nDistance;
			if ( e.isHorizontal ) {

				pDistance = puv.x - uv.x;
				nDistance = uv.x - nuv.x;

			} else {

				pDistance = puv.y - uv.y;
				nDistance = uv.y - nuv.y;

			}

			float shortestDistance;
			bool deltaSign;
			if ( pDistance <= nDistance ) {

				shortestDistance = pDistance;
				deltaSign = pLuminanceDelta >= 0.0;

			} else {

				shortestDistance = nDistance;
				deltaSign = nLuminanceDelta >= 0.0;

			}

			if ( deltaSign == ( l.m - edgeLuminance >= 0.0 ) ) {

				return 0.0;

			}

			return 0.5 - shortestDistance / ( pDistance + nDistance );

		}

		vec4 ApplyFXAA( sampler2D  tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData luminance = SampleLuminanceNeighborhood( tex2D, texSize, uv );
			if ( ShouldSkipPixel( luminance ) ) {

				return Sample( tex2D, uv );

			}

			float pixelBlend = DeterminePixelBlendFactor( luminance );
			EdgeData edge = DetermineEdge( texSize, luminance );
			float edgeBlend = DetermineEdgeBlendFactor( tex2D, texSize, luminance, edge, uv );
			float finalBlend = max( pixelBlend, edgeBlend );

			if (edge.isHorizontal) {

				uv.y += edge.pixelStep * finalBlend;

			} else {

				uv.x += edge.pixelStep * finalBlend;

			}

			return Sample( tex2D, uv );

		}

		void main() {

			gl_FragColor = ApplyFXAA( tDiffuse, resolution.xy, vUv );

		}`};var Ar={name:"RGBShiftShader",uniforms:{tDiffuse:{value:null},amount:{value:.005},angle:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform float amount;
		uniform float angle;

		varying vec2 vUv;

		void main() {

			vec2 offset = amount * vec2( cos(angle), sin(angle));
			vec4 cr = texture2D(tDiffuse, vUv + offset);
			vec4 cga = texture2D(tDiffuse, vUv);
			vec4 cb = texture2D(tDiffuse, vUv - offset);
			gl_FragColor = vec4(cr.r, cga.g, cb.b, cga.a);

		}`};import{AnimationClip as Hr,Bone as Gr,Box3 as jr,BufferAttribute as Wt,BufferGeometry as ds,ClampToEdgeWrapping as Vr,Color as He,ColorManagement as ss,DirectionalLight as Wr,DoubleSide as Kr,FileLoader as ps,FrontSide as Xr,Group as Kt,ImageBitmapLoader as qr,InstancedMesh as Qr,InterleavedBuffer as Yr,InterleavedBufferAttribute as Zr,Interpolant as Jr,InterpolateDiscrete as $r,InterpolateLinear as ms,Line as ei,LineBasicMaterial as ti,LineLoop as ni,LineSegments as si,LinearFilter as Zt,LinearMipmapLinearFilter as gs,LinearMipmapNearestFilter as ri,LinearSRGBColorSpace as De,Loader as ii,LoaderUtils as dt,Material as Xt,MathUtils as oi,Matrix4 as Mt,Mesh as ai,MeshBasicMaterial as ht,MeshPhysicalMaterial as Te,MeshStandardMaterial as xs,MirroredRepeatWrapping as li,NearestFilter as ys,NearestMipmapLinearFilter as ci,NearestMipmapNearestFilter as ui,NumberKeyframeTrack as rs,Object3D as vs,OrthographicCamera as fi,PerspectiveCamera as hi,PointLight as di,Points as pi,PointsMaterial as mi,PropertyBinding as gi,Quaternion as bs,QuaternionKeyframeTrack as is,RepeatWrapping as Jt,Skeleton as xi,SkinnedMesh as yi,Sphere as vi,SpotLight as bi,Texture as os,TextureLoader as Ti,TriangleFanDrawMode as Si,TriangleStripDrawMode as wi,Vector2 as Ts,Vector3 as ze,VectorKeyframeTrack as as,SRGBColorSpace as pt,InstancedBufferAttribute as ls}from"three";var es={};Hs(es,{computeMikkTSpaceTangents:()=>Lr,computeMorphedAttributes:()=>kr,deepCloneAttribute:()=>Ir,deinterleaveAttribute:()=>wt,deinterleaveGeometry:()=>Ur,estimateBytesUsed:()=>Or,interleaveAttributes:()=>Nr,mergeAttributes:()=>jt,mergeGeometries:()=>Pr,mergeGroups:()=>Fr,mergeVertices:()=>Br,remapAttribute:()=>Vt,toCreasedNormals:()=>zr,toTrianglesDrawMode:()=>At});import{BufferAttribute as Ye,BufferGeometry as Mr,Float32BufferAttribute as Zn,InstancedBufferAttribute as $n,InterleavedBuffer as _r,InterleavedBufferAttribute as Er,MathUtils as Cr,TriangleFanDrawMode as Jn,TriangleStripDrawMode as Rr,TrianglesDrawMode as Dr,Vector3 as Re}from"three";function Lr(l,e,t=!0){if(!e||!e.isReady)throw new Error("THREE.BufferGeometryUtils: Initialized MikkTSpace library required.");if(!l.hasAttribute("position")||!l.hasAttribute("normal")||!l.hasAttribute("uv"))throw new Error('THREE.BufferGeometryUtils: Tangents require "position", "normal", and "uv" attributes.');function n(a){if(a.normalized||a.isInterleavedBufferAttribute){let c=new Float32Array(a.count*a.itemSize);for(let u=0,f=0;u<a.count;u++)c[f++]=a.getX(u),c[f++]=a.getY(u),a.itemSize>2&&(c[f++]=a.getZ(u));return c}return a.array instanceof Float32Array?a.array:new Float32Array(a.array)}let s=l.index?l.toNonIndexed():l,r=e.generateTangents(n(s.attributes.position),n(s.attributes.normal),n(s.attributes.uv));if(t)for(let a=3;a<r.length;a+=4)r[a]*=-1;let i=s.attributes.normal,o=i.array;if(i.normalized&&(o instanceof Int8Array||o instanceof Int16Array)){let a=new o.constructor(r.length);for(let c=0;c<r.length;c++)a[c]=Cr.normalize(r[c],a);s.setAttribute("tangent",new Ye(a,4,!0))}else s.setAttribute("tangent",new Ye(r,4));return l!==s&&l.copy(s),l}function Pr(l,e=!1){let t=l[0].index!==null,n=new Set(Object.keys(l[0].attributes)),s=new Set(Object.keys(l[0].morphAttributes)),r={},i={},o=l[0].morphTargetsRelative,a=new Mr;a.morphTargetsRelative=o;let c=0;for(let u=0;u<l.length;++u){let f=l[u],d=0,g=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let w in f.attributes){if(!n.has(w))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+w+'" attribute exists among all geometries, or in none of them.'),null;r[w]===void 0&&(r[w]=[]),r[w].push(f.attributes[w]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let w in f.morphAttributes){if(!s.has(w))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[w].length!==l[0].morphAttributes[w].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+w+'" morph attribute.'),null;i[w]===void 0&&(i[w]=[]),i[w].push(f.morphAttributes[w]),g++}if(g!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let w;if(t)w=f.index.count;else if(f.attributes.position!==void 0)w=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;a.addGroup(c,w,u),c+=w}}if(t){let u=0,f=[];for(let d=0;d<l.length;++d){let g=l[d].index;for(let w=0;w<g.count;++w)f.push(g.getX(w)+u);u+=l[d].attributes.position.count}a.setIndex(f)}for(let u in r){let f=jt(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;a.setAttribute(u,f)}for(let u in i){let f=i[u][0].length;if(f!==0){a.morphAttributes=a.morphAttributes||{},a.morphAttributes[u]=[];for(let d=0;d<f;++d){let g=[];for(let A=0;A<i[u].length;++A)g.push(i[u][A][d]);let w=jt(g);if(!w)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;a.morphAttributes[u].push(w)}}}return a}function jt(l){let e,t,n,s=-1,r=0;for(let c=0;c<l.length;++c){let u=l[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let i=new e(r),o=new Ye(i,t,n),a=0;for(let c=0;c<l.length;++c){let u=l[c];if(u.isInterleavedBufferAttribute){let f=a/t;for(let d=0,g=u.count;d<g;d++)for(let w=0;w<t;w++){let A=u.getComponent(d,w);o.setComponent(d+f,w,A)}}else i.set(u.array,a);a+=u.count*t}return s!==void 0&&(o.gpuType=s),o}function Ir(l){return l.isInstancedInterleavedBufferAttribute||l.isInterleavedBufferAttribute?wt(l):l.isInstancedBufferAttribute?new $n().copy(l):new Ye().copy(l)}function Nr(l){let e,t=0,n=0;for(let c=0,u=l.length;c<u;++c){let f=l[c];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("AttributeBuffers of different types cannot be interleaved"),null;t+=f.array.length,n+=f.itemSize}let s=new _r(new e(t),n),r=0,i=[],o=["getX","getY","getZ","getW"],a=["setX","setY","setZ","setW"];for(let c=0,u=l.length;c<u;c++){let f=l[c],d=f.itemSize,g=f.count,w=new Er(s,d,r,f.normalized);i.push(w),r+=d;for(let A=0;A<g;A++)for(let M=0;M<d;M++)w[a[M]](A,f[o[M]](A))}return i}function wt(l){let e=l.data.array.constructor,t=l.count,n=l.itemSize,s=l.normalized,r=new e(t*n),i;l.isInstancedInterleavedBufferAttribute?i=new $n(r,n,s,l.meshPerAttribute):i=new Ye(r,n,s);for(let o=0;o<t;o++)i.setX(o,l.getX(o)),n>=2&&i.setY(o,l.getY(o)),n>=3&&i.setZ(o,l.getZ(o)),n>=4&&i.setW(o,l.getW(o));return i}function Ur(l){let e=l.attributes,t=l.morphAttributes,n=new Map;for(let s in e){let r=e[s];r.isInterleavedBufferAttribute&&(n.has(r)||n.set(r,wt(r)),e[s]=n.get(r))}for(let s in t){let r=t[s];for(let i=0,o=r.length;i<o;i++){let a=r[i];a.isInterleavedBufferAttribute&&(n.has(a)||n.set(a,wt(a)),r[i]=n.get(a))}}}function Or(l){let e=0;for(let n in l.attributes){let s=l.getAttribute(n);e+=s.count*s.itemSize*s.array.BYTES_PER_ELEMENT}let t=l.getIndex();return e+=t?t.count*t.itemSize*t.array.BYTES_PER_ELEMENT:0,e}function Br(l,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},n=l.getIndex(),s=l.getAttribute("position"),r=n?n.count:s.count,i=0,o=Object.keys(l.attributes),a=[],c=new Map,u=[],f=["getX","getY","getZ","getW"],d=e*.5,g=Math.log10(1/e),w=Math.pow(10,g),A=d*w;for(let _=0;_<r;_++){let G=n?n.getX(_):_,P="";for(let v=0,D=o.length;v<D;v++){let V=o[v],k=l.getAttribute(V),L=k.itemSize;for(let z=0;z<L;z++)P+=`${Math.trunc(k[f[z]](G)*w+A)},`}P in t?u.push(t[P]):(a.push(G),t[P]=i,u.push(i),i++)}let M=l.clone();for(let _ in l.attributes)M.setAttribute(_,Vt(l.attributes[_],a,c));for(let _ in l.morphAttributes)M.morphAttributes[_]=l.morphAttributes[_].map(G=>Vt(G,a,c));return M.setIndex(u),M}function At(l,e){if(e===Dr)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),l;if(e===Jn||e===Rr){let t=l.getIndex();if(t===null){let r=[],i=l.getAttribute("position");if(i!==void 0){for(let o=0;o<i.count;o++)r.push(o);l.setIndex(r),t=l.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),l}let n=t.count-2,s=[];if(e===Jn)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),l.setIndex(s),l.clearGroups(),l}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),l}function kr(l){let e=new Re,t=new Re,n=new Re,s=new Re,r=new Re,i=new Re,o=new Re,a=new Re,c=new Re;function u(Q,q,$,ue,ie,ee,le,ce){e.fromBufferAttribute(q,ie),t.fromBufferAttribute(q,ee),n.fromBufferAttribute(q,le);let E=Q.morphTargetInfluences;if($&&E){o.set(0,0,0),a.set(0,0,0),c.set(0,0,0);for(let T=0,p=$.length;T<p;T++){let h=E[T],b=$[T];h!==0&&(s.fromBufferAttribute(b,ie),r.fromBufferAttribute(b,ee),i.fromBufferAttribute(b,le),ue?(o.addScaledVector(s,h),a.addScaledVector(r,h),c.addScaledVector(i,h)):(o.addScaledVector(s.sub(e),h),a.addScaledVector(r.sub(t),h),c.addScaledVector(i.sub(n),h)))}e.add(o),t.add(a),n.add(c)}Q.isSkinnedMesh&&(Q.applyBoneTransform(ie,e),Q.applyBoneTransform(ee,t),Q.applyBoneTransform(le,n)),ce[ie*3+0]=e.x,ce[ie*3+1]=e.y,ce[ie*3+2]=e.z,ce[ee*3+0]=t.x,ce[ee*3+1]=t.y,ce[ee*3+2]=t.z,ce[le*3+0]=n.x,ce[le*3+1]=n.y,ce[le*3+2]=n.z}let f=l.geometry,d=l.material,g,w,A,M=f.index,_=f.attributes.position,G=f.morphAttributes.position,P=f.morphTargetsRelative,v=f.attributes.normal,D=f.morphAttributes.normal,V=f.groups,k=f.drawRange,L,z,W,K,H,Z,J,te=new Float32Array(_.count*_.itemSize),ne=new Float32Array(v.count*v.itemSize);if(M!==null)if(Array.isArray(d))for(L=0,W=V.length;L<W;L++)for(H=V[L],Z=Math.max(H.start,k.start),J=Math.min(H.start+H.count,k.start+k.count),z=Z,K=J;z<K;z+=3)g=M.getX(z),w=M.getX(z+1),A=M.getX(z+2),u(l,_,G,P,g,w,A,te),u(l,v,D,P,g,w,A,ne);else for(Z=Math.max(0,k.start),J=Math.min(M.count,k.start+k.count),L=Z,W=J;L<W;L+=3)g=M.getX(L),w=M.getX(L+1),A=M.getX(L+2),u(l,_,G,P,g,w,A,te),u(l,v,D,P,g,w,A,ne);else if(Array.isArray(d))for(L=0,W=V.length;L<W;L++)for(H=V[L],Z=Math.max(H.start,k.start),J=Math.min(H.start+H.count,k.start+k.count),z=Z,K=J;z<K;z+=3)g=z,w=z+1,A=z+2,u(l,_,G,P,g,w,A,te),u(l,v,D,P,g,w,A,ne);else for(Z=Math.max(0,k.start),J=Math.min(_.count,k.start+k.count),L=Z,W=J;L<W;L+=3)g=L,w=L+1,A=L+2,u(l,_,G,P,g,w,A,te),u(l,v,D,P,g,w,A,ne);let X=new Zn(te,3),N=new Zn(ne,3);return{positionAttribute:_,normalAttribute:v,morphedPositionAttribute:X,morphedNormalAttribute:N}}function Fr(l){if(l.groups.length===0)return console.warn("THREE.BufferGeometryUtils.mergeGroups(): No groups are defined. Nothing to merge."),l;let e=l.groups;if(e=e.sort((i,o)=>i.materialIndex!==o.materialIndex?i.materialIndex-o.materialIndex:i.start-o.start),l.getIndex()===null){let i=l.getAttribute("position"),o=[];for(let a=0;a<i.count;a+=3)o.push(a,a+1,a+2);l.setIndex(o)}let t=l.getIndex(),n=[];for(let i=0;i<e.length;i++){let o=e[i];o.count===1/0&&(o.count=t.count-o.start);let a=o.start,c=a+o.count;for(let u=a;u<c;u++)n.push(t.getX(u))}l.dispose(),l.setIndex(n);let s=0;for(let i=0;i<e.length;i++){let o=e[i];o.start=s,s+=o.count}let r=e[0];l.groups=[r];for(let i=1;i<e.length;i++){let o=e[i];r.materialIndex===o.materialIndex?r.count+=o.count:(r=o,l.groups.push(r))}return l}function zr(l,e=Math.PI/3){let t=l.index?l.toNonIndexed():l,n=t.attributes.position,s=n.count,r;if(n.isBufferAttribute===!0&&n.itemSize===3&&n.normalized===!1)r=n.array;else{r=new Float64Array(s*3);for(let v=0;v<s;v++)r[3*v+0]=n.getX(v),r[3*v+1]=n.getY(v),r[3*v+2]=n.getZ(v)}let i=Math.cos(e),o=(1+1e-10)*100,a=s/3,c=new Float64Array(a*3);for(let v=0;v<a;v++){let D=9*v,V=r[D+0],k=r[D+1],L=r[D+2],z=r[D+3],W=r[D+4],K=r[D+5],H=r[D+6],Z=r[D+7],J=r[D+8],te=H-z,ne=Z-W,X=J-K,N=V-z,Q=k-W,q=L-K,$=ne*q-X*Q,ue=X*N-te*q,ie=te*Q-ne*N,ee=1/(Math.sqrt($*$+ue*ue+ie*ie)||1);c[3*v+0]=$*ee,c[3*v+1]=ue*ee,c[3*v+2]=ie*ee}let u=new Int32Array(s),f=new Float64Array(s*3),d=1;for(;d<s*2;)d<<=1;let g=d-1,w=new Int32Array(d),A=0;for(let v=0;v<s;v++){let D=3*v,V=Math.trunc(r[D+0]*o),k=Math.trunc(r[D+1]*o),L=Math.trunc(r[D+2]*o),z=(Math.imul(V,73856093)^Math.imul(k,19349663)^Math.imul(L,83492791))&g;for(;;){let W=w[z];if(W===0){let H=3*A;f[H+0]=V,f[H+1]=k,f[H+2]=L,w[z]=A+1,u[v]=A++;break}let K=3*(W-1);if(f[K+0]===V&&f[K+1]===k&&f[K+2]===L){u[v]=W-1;break}z=z+1&g}}let M=new Int32Array(A+1);for(let v=0;v<s;v++)M[u[v]+1]++;for(let v=0;v<A;v++)M[v+1]+=M[v];let _=new Int32Array(s),G=M.slice(0,A);for(let v=0;v<a;v++){let D=3*v;_[G[u[D+0]]++]=v,_[G[u[D+1]]++]=v,_[G[u[D+2]]++]=v}let P=new Float32Array(s*3);for(let v=0;v<a;v++){let D=3*v,V=c[D+0],k=c[D+1],L=c[D+2];for(let z=0;z<3;z++){let W=D+z,K=u[W],H=0,Z=0,J=0;for(let ne=M[K],X=M[K+1];ne<X;ne++){let N=3*_[ne],Q=c[N+0],q=c[N+1],$=c[N+2];V*Q+k*q+L*$>i&&(H+=Q,Z+=q,J+=$)}let te=1/(Math.sqrt(H*H+Z*Z+J*J)||1);P[3*W+0]=H*te,P[3*W+1]=Z*te,P[3*W+2]=J*te}}return t.setAttribute("normal",new Ye(P,3,!1)),t}function Vt(l,e,t=new Map){let n=l.isInterleavedBufferAttribute,s=n?l.data:l,r=n?s.stride:l.itemSize,i=n?t.get(s):void 0;if(i===void 0){let a=new s.array.constructor(e.length*r);for(let c=0;c<e.length;c++)for(let u=0;u<r;u++)a[c*r+u]=s.array[e[c]*r+u];i=n?new s.constructor(a,r,s.meshPerAttribute):new l.constructor(a,l.itemSize,l.normalized,l.meshPerAttribute),i.setUsage(s.usage),n&&t.set(s,i)}let o=n?new l.constructor(i,l.itemSize,l.offset,l.normalized):i;return o.name=l.name,n||(o.gpuType=l.gpuType),o}import{AnimationClip as da,AnimationMixer as pa,Matrix4 as ma,Quaternion as ga,QuaternionKeyframeTrack as xa,SkeletonHelper as ya,Vector3 as va,VectorKeyframeTrack as ba}from"three";function ts(l){let e=new Map,t=new Map,n=l.clone();return ns(l,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,i=e.get(s),o=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=o.map(function(a){return t.get(a)}),r.bind(r.skeleton,r.bindMatrix)}),n}function ns(l,e,t){t(l,e);for(let n=0;n<l.children.length;n++)ns(l.children[n],e.children[n],t)}var $t=class extends ii{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new sn(t)}),this.register(function(t){return new rn(t)}),this.register(function(t){return new on(t)}),this.register(function(t){return new mn(t)}),this.register(function(t){return new gn(t)}),this.register(function(t){return new xn(t)}),this.register(function(t){return new ln(t)}),this.register(function(t){return new cn(t)}),this.register(function(t){return new un(t)}),this.register(function(t){return new fn(t)}),this.register(function(t){return new nn(t)}),this.register(function(t){return new hn(t)}),this.register(function(t){return new an(t)}),this.register(function(t){return new pn(t)}),this.register(function(t){return new dn(t)}),this.register(function(t){return new en(t)}),this.register(function(t){return new _t(t,Y.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new _t(t,Y.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new yn(t)})}load(e,t,n,s){let r=this,i;if(this.resourcePath!=="")i=this.resourcePath;else if(this.path!==""){let c=dt.extractUrlBase(e);i=dt.resolveURL(c,this.path)}else i=dt.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},a=new ps(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(c){try{r.parse(c,i,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,i={},o={},a=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(a.decode(new Uint8Array(e,0,4))===Ss){try{i[Y.KHR_BINARY_GLTF]=new vn(e)}catch(f){s&&s(f);return}r=JSON.parse(i[Y.KHR_BINARY_GLTF].content)}else r=JSON.parse(a.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new _n(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let f=this.pluginCallbacks[u](c);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[f.name]=f,i[f.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let f=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(f){case Y.KHR_MATERIALS_UNLIT:i[f]=new tn;break;case Y.KHR_DRACO_MESH_COMPRESSION:i[f]=new bn(r,this.dracoLoader);break;case Y.KHR_TEXTURE_TRANSFORM:i[f]=new Tn;break;case Y.KHR_MESH_QUANTIZATION:i[f]=new Sn;break;default:d.indexOf(f)>=0&&o[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}c.setExtensions(i),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function Ai(){let l={};return{get:function(e){return l[e]},add:function(e,t){l[e]=t},remove:function(e){delete l[e]},removeAll:function(){l={}}}}function ae(l,e,t){let n=l.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var Y={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},en=class{constructor(e){this.parser=e,this.name=Y.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,a=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new He(16777215);a.color!==void 0&&u.setRGB(a.color[0],a.color[1],a.color[2],De);let f=a.range!==void 0?a.range:0;switch(a.type){case"directional":c=new Wr(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new di(u),c.distance=f;break;case"spot":c=new bi(u),c.distance=f,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle!==void 0?a.spot.innerConeAngle:0,a.spot.outerConeAngle=a.spot.outerConeAngle!==void 0?a.spot.outerConeAngle:Math.PI/4,c.angle=a.spot.outerConeAngle,c.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+a.type)}return c.position.set(0,0,0),Ae(c,a),a.intensity!==void 0&&(c.intensity=a.intensity),c.name=t.createUniqueName(a.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(a){return n._getNodeRef(t.cache,o,a)})}},tn=class{constructor(){this.name=Y.KHR_MATERIALS_UNLIT}getMaterialType(){return ht}extendParams(e,t,n){let s=[];e.color=new He(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let i=r.baseColorFactor;e.color.setRGB(i[0],i[1],i[2],De),e.opacity=i[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,pt))}return Promise.all(s)}},nn=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=ae(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},sn=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return ae(this.parser,e,this.name)!==null?Te:null}extendMaterialParams(e,t){let n=ae(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ts(r,r)}return Promise.all(s)}},rn=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return ae(this.parser,e,this.name)!==null?Te:null}extendMaterialParams(e,t){let n=ae(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},on=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_DISPERSION}getMaterialType(e){return ae(this.parser,e,this.name)!==null?Te:null}extendMaterialParams(e,t){let n=ae(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},an=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return ae(this.parser,e,this.name)!==null?Te:null}extendMaterialParams(e,t){let n=ae(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},ln=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_SHEEN}getMaterialType(e){return ae(this.parser,e,this.name)!==null?Te:null}extendMaterialParams(e,t){let n=ae(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new He(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],De)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,pt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},cn=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return ae(this.parser,e,this.name)!==null?Te:null}extendMaterialParams(e,t){let n=ae(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},un=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_VOLUME}getMaterialType(e){return ae(this.parser,e,this.name)!==null?Te:null}extendMaterialParams(e,t){let n=ae(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new He().setRGB(r[0],r[1],r[2],De),Promise.all(s)}},fn=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_IOR}getMaterialType(e){return ae(this.parser,e,this.name)!==null?Te:null}extendMaterialParams(e,t){let n=ae(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},hn=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_SPECULAR}getMaterialType(e){return ae(this.parser,e,this.name)!==null?Te:null}extendMaterialParams(e,t){let n=ae(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new He().setRGB(r[0],r[1],r[2],De),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,pt)),Promise.all(s)}},dn=class{constructor(e){this.parser=e,this.name=Y.EXT_MATERIALS_BUMP}getMaterialType(e){return ae(this.parser,e,this.name)!==null?Te:null}extendMaterialParams(e,t){let n=ae(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},pn=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return ae(this.parser,e,this.name)!==null?Te:null}extendMaterialParams(e,t){let n=ae(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},mn=class{constructor(e){this.parser=e,this.name=Y.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],i=t.options.ktx2Loader;if(!i){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,i)}},gn=class{constructor(e){this.parser=e,this.name=Y.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let i=r.extensions[t],o=s.images[i.source],a=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(a=c)}return n.loadTextureImage(e,i.source,a)}},xn=class{constructor(e){this.parser=e,this.name=Y.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let i=r.extensions[t],o=s.images[i.source],a=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(a=c)}return n.loadTextureImage(e,i.source,a)}},_t=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let a=s.byteOffset||0,c=s.byteLength||0,u=s.count,f=s.byteStride,d=new Uint8Array(o,a,c);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(u,f,d,s.mode,s.filter).then(function(g){return g.buffer}):i.ready.then(function(){let g=new ArrayBuffer(u*f);return i.decodeGltfBuffer(new Uint8Array(g),u,f,d,s.mode,s.filter),g})})}else return null}},yn=class{constructor(e){this.name=Y.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==be.TRIANGLES&&c.mode!==be.TRIANGLE_STRIP&&c.mode!==be.TRIANGLE_FAN&&c.mode!==void 0)return null;let i=n.extensions[this.name].attributes,o=[],a={};for(let c in i)o.push(this.parser.getDependency("accessor",i[c]).then(u=>(a[c]=u,a[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let u=c.pop(),f=u.isGroup?u.children:[u],d=c[0].count,g=[];for(let w of f){let A=new Mt,M=new ze,_=new bs,G=new ze(1,1,1),P=new Qr(w.geometry,w.material,d);for(let D=0;D<d;D++)a.TRANSLATION&&M.fromBufferAttribute(a.TRANSLATION,D),a.ROTATION&&_.fromBufferAttribute(a.ROTATION,D),a.SCALE&&G.fromBufferAttribute(a.SCALE,D),P.setMatrixAt(D,A.compose(M,_,G));let v=null;for(let D in a)if(D==="_COLOR_0"){let V=a[D];P.instanceColor=new ls(V.array,V.itemSize,V.normalized)}else if(D!=="TRANSLATION"&&D!=="ROTATION"&&D!=="SCALE"){if(v===null){let k=P.geometry;v=new ds,v.name=k.name;for(let L in k.attributes)v.setAttribute(L,k.attributes[L]);for(let L in k.morphAttributes)v.morphAttributes[L]=k.morphAttributes[L];k.index!==null&&v.setIndex(k.index),v.morphTargetsRelative=k.morphTargetsRelative;for(let L of k.groups)v.addGroup(L.start,L.count,L.materialIndex);k.boundingBox!==null&&(v.boundingBox=k.boundingBox.clone()),k.boundingSphere!==null&&(v.boundingSphere=k.boundingSphere.clone()),v.drawRange.start=k.drawRange.start,v.drawRange.count=k.drawRange.count,v.userData=Object.assign({},k.userData),P.geometry=v}let V=a[D];v.setAttribute(D,new ls(V.array,V.itemSize,V.normalized))}vs.prototype.copy.call(P,w),this.parser.assignFinalMaterial(P),g.push(P)}return u.isGroup?(u.clear(),u.add(...g),u):g[0]}))}},Ss="glTF",ft=12,cs={JSON:1313821514,BIN:5130562},vn=class{constructor(e){this.name=Y.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ft),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Ss)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ft,r=new DataView(e,ft),i=0;for(;i<s;){let o=r.getUint32(i,!0);i+=4;let a=r.getUint32(i,!0);if(i+=4,a===cs.JSON){let c=new Uint8Array(e,ft+i,o);this.content=n.decode(c)}else if(a===cs.BIN){let c=ft+i;this.body=e.slice(c,c+o)}i+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},bn=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Y.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,i=e.extensions[this.name].attributes,o={},a={},c={};for(let u in i){let f=An[u]||u.toLowerCase();o[f]=i[u]}for(let u in e.attributes){let f=An[u]||u.toLowerCase();if(i[u]!==void 0){let d=n.accessors[e.attributes[u]],g=Ze[d.componentType];c[f]=g.name,a[f]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(f,d){s.decodeDracoFile(u,function(g){for(let w in g.attributes){let A=g.attributes[w],M=a[w];M!==void 0&&(A.normalized=M)}f(g)},o,c,De,d)})})}},Tn=class{constructor(){this.name=Y.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Sn=class{constructor(){this.name=Y.KHR_MESH_QUANTIZATION}},Et=class extends Jr{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let i=0;i!==s;i++)t[i]=n[r+i];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,i=this.sampleValues,o=this.valueSize,a=o*2,c=o*3,u=s-t,f=(n-t)/u,d=f*f,g=d*f,w=e*c,A=w-c,M=-2*g+3*d,_=g-d,G=1-M,P=_-d+f;for(let v=0;v!==o;v++){let D=i[A+v+o],V=i[A+v+a]*u,k=i[w+v+o],L=i[w+v]*u;r[v]=G*D+P*V+M*k+_*L}return r}},Mi=new bs,wn=class extends Et{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Mi.fromArray(r).normalize().toArray(r),r}},be={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ze={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},us={9728:ys,9729:Zt,9984:ui,9985:ri,9986:ci,9987:gs},fs={33071:Vr,33648:li,10497:Jt},qt={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},An={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ne={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},_i={CUBICSPLINE:void 0,LINEAR:ms,STEP:$r},Qt={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Ei(l){return l.DefaultMaterial===void 0&&(l.DefaultMaterial=new xs({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Xr})),l.DefaultMaterial}function Fe(l,e,t){for(let n in t.extensions)l[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ae(l,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(l.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Ci(l,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let f=e[c];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(s=!0),f.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(l);let i=[],o=[],a=[];for(let c=0,u=e.length;c<u;c++){let f=e[c];if(n){let d=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):l.attributes.position;i.push(d)}if(s){let d=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):l.attributes.normal;o.push(d)}if(r){let d=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):l.attributes.color;a.push(d)}}return Promise.all([Promise.all(i),Promise.all(o),Promise.all(a)]).then(function(c){let u=c[0],f=c[1],d=c[2];return n&&(l.morphAttributes.position=u),s&&(l.morphAttributes.normal=f),r&&(l.morphAttributes.color=d),l.morphTargetsRelative=!0,l})}function Ri(l,e){if(l.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)l.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(l.morphTargetInfluences.length===t.length){l.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)l.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Di(l){let e,t=l.extensions&&l.extensions[Y.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Yt(t.attributes):e=l.indices+":"+Yt(l.attributes)+":"+l.mode,l.targets!==void 0)for(let n=0,s=l.targets.length;n<s;n++)e+=":"+Yt(l.targets[n]);return e}function Yt(l){let e="",t=Object.keys(l).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+l[t[n]]+";";return e}function Mn(l){switch(l){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Li(l){return l.search(/\.jpe?g($|\?)/i)>0||l.search(/^data\:image\/jpeg/)===0?"image/jpeg":l.search(/\.webp($|\?)/i)>0||l.search(/^data\:image\/webp/)===0?"image/webp":l.search(/\.ktx2($|\?)/i)>0||l.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Pi=new Mt,_n=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Ai,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,i=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let a=o.match(/Version\/(\d+)/);s=n&&a?parseInt(a[1],10):-1,r=o.indexOf("Firefox")>-1,i=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&i<98?(this.textureLoader=new Ti(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new qr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ps(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(i){return i._markDefs&&i._markDefs()}),Promise.all(this._invokeAll(function(i){return i.beforeRoot&&i.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(i){let o={scene:i[0][s.scene||0],scenes:i[0],animations:i[1],cameras:i[2],asset:s.asset,parser:n,userData:{}};return Fe(r,o,s),Ae(o,s),Promise.all(n._invokeAll(function(a){return a.afterRoot&&a.afterRoot(o)})).then(function(){for(let a of o.scenes)a.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let i=t[s].joints;for(let o=0,a=i.length;o<a;o++)e[i[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let i=e[s];i.mesh!==void 0&&(this._addNodeRef(this.meshCache,i.mesh),i.skin!==void 0&&(n[i.mesh].isSkinnedMesh=!0)),i.camera!==void 0&&this._addNodeRef(this.cameraCache,i.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(i,o)=>{let a=this.associations.get(i);a!=null&&this.associations.set(o,a);for(let[c,u]of i.children.entries())r(u,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,i){return n.getDependency(e,i)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Y.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,i){n.load(dt.resolveURL(t.uri,s.path),r,void 0,function(){i(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let i=qt[s.type],o=Ze[s.componentType],a=s.normalized===!0,c=new o(s.count*i);return Promise.resolve(new Wt(c,i,a))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(i){let o=i[0],a=qt[s.type],c=Ze[s.componentType],u=c.BYTES_PER_ELEMENT,f=u*a,d=s.byteOffset||0,g=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,w=s.normalized===!0,A,M;if(g&&g!==f){let _=Math.floor(d/g),G="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+_+":"+s.count,P=t.cache.get(G);P||(A=new c(o,_*g,s.count*g/u),P=new Yr(A,g/u),t.cache.add(G,P)),M=new Zr(P,a,d%g/u,w)}else o===null?A=new c(s.count*a):A=new c(o,d,s.count*a),M=new Wt(A,a,w);if(s.sparse!==void 0){let _=qt.SCALAR,G=Ze[s.sparse.indices.componentType],P=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,D=new G(i[1],P,s.sparse.count*_),V=new c(i[2],v,s.sparse.count*a);o!==null&&(M=new Wt(M.array.slice(),M.itemSize,M.normalized)),M.normalized=!1;for(let k=0,L=D.length;k<L;k++){let z=D[k];if(M.setX(z,V[k*a]),a>=2&&M.setY(z,V[k*a+1]),a>=3&&M.setZ(z,V[k*a+2]),a>=4&&M.setW(z,V[k*a+3]),a>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}M.normalized=w}return M})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],o=this.textureLoader;if(i.uri){let a=n.manager.getHandler(i.uri);a!==null&&(o=a)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,i=r.textures[e],o=r.images[t],a=(o.uri||o.bufferView)+":"+i.sampler;if(this.textureCache[a])return this.textureCache[a];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=i.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let d=(r.samplers||{})[i.sampler]||{};return u.magFilter=us[d.magFilter]||Zt,u.minFilter=us[d.minFilter]||gs,u.wrapS=fs[d.wrapS]||Jt,u.wrapT=fs[d.wrapT]||Jt,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==ys&&u.minFilter!==Zt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[a]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let i=s.images[e],o=self.URL||self.webkitURL,a=i.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&i.bufferView!==void 0)u=n.getDependency("bufferView",i.bufferView).then(function(d){return new Promise(function(g,w){t.parse(d,g,w)})});else{if(i.bufferView!==void 0)a=n.getDependency("bufferView",i.bufferView).then(function(d){c=!0;let g=new Blob([d],{type:i.mimeType});return a=o.createObjectURL(g),a});else if(i.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(a).then(function(d){return new Promise(function(g,w){let A=g;t.isImageBitmapLoader===!0&&(A=function(M){let _=new os(M);_.needsUpdate=!0,g(_)}),t.load(dt.resolveURL(d,r.path),A,void 0,w)})})}let f=u.then(function(d){return c===!0&&o.revokeObjectURL(a),Ae(d,i),d.userData.mimeType=i.mimeType||Li(i.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",a),d});return this.sourceCache[e]=f,f}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(i){if(!i)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(i=i.clone(),i.channel=n.texCoord),r.extensions[Y.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Y.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let a=r.associations.get(i);i=r.extensions[Y.KHR_TEXTURE_TRANSFORM].extendTexture(i,o),r.associations.set(i,a)}}return s!==void 0&&(i.colorSpace=s),e[t]=i,i})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,i=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,a=this.cache.get(o);a||(a=new mi,Xt.prototype.copy.call(a,n),a.color.copy(n.color),a.map=n.map,a.sizeAttenuation=!1,this.cache.add(o,a)),n=a}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,a=this.cache.get(o);a||(a=new ti,Xt.prototype.copy.call(a,n),a.color.copy(n.color),a.map=n.map,this.cache.add(o,a)),n=a}if(s||r||i){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),i&&(o+="flat-shading:");let a=this.cache.get(o);a||(a=n.clone(),r&&(a.vertexColors=!0),i&&(a.flatShading=!0),s&&(a.normalScale&&(a.normalScale.y*=-1),a.clearcoatNormalScale&&(a.clearcoatNormalScale.y*=-1)),this.cache.add(o,a),this.associations.set(a,this.associations.get(n))),n=a}e.material=n}getMaterialType(){return xs}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],i,o={},a=r.extensions||{},c=[];if(a[Y.KHR_MATERIALS_UNLIT]){let f=s[Y.KHR_MATERIALS_UNLIT];i=f.getMaterialType(),c.push(f.extendParams(o,r,t))}else{let f=r.pbrMetallicRoughness||{};if(o.color=new He(1,1,1),o.opacity=1,Array.isArray(f.baseColorFactor)){let d=f.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],De),o.opacity=d[3]}f.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",f.baseColorTexture,pt)),o.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,o.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",f.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",f.metallicRoughnessTexture))),i=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Kr);let u=r.alphaMode||Qt.OPAQUE;if(u===Qt.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Qt.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&i!==ht&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Ts(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;o.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&i!==ht&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&i!==ht){let f=r.emissiveFactor;o.emissive=new He().setRGB(f[0],f[1],f[2],De)}return r.emissiveTexture!==void 0&&i!==ht&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,pt)),Promise.all(c).then(function(){let f=new i(o);return r.name&&(f.name=r.name),Ae(f,r),t.associations.set(f,{materials:e}),r.extensions&&Fe(s,f,r),f})}createUniqueName(e){let t=gi.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[Y.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(a){return hs(a,o,t)})}let i=[];for(let o=0,a=e.length;o<a;o++){let c=e[o],u=Di(c),f=s[u];if(f)i.push(f.promise);else{let d;c.extensions&&c.extensions[Y.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=hs(new ds,c,t),c.mode===be.TRIANGLE_STRIP?d=d.then(g=>At(g,wi)):c.mode===be.TRIANGLE_FAN&&(d=d.then(g=>At(g,Si))),s[u]={primitive:c,promise:d},i.push(d)}}return Promise.all(i)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],i=r.primitives,o=[];for(let a=0,c=i.length;a<c;a++){let u=i[a].material===void 0?Ei(this.cache):this.getDependency("material",i[a].material);o.push(u)}return o.push(t.loadGeometries(i)),Promise.all(o).then(async function(a){let c=a.slice(0,a.length-1),u=a[a.length-1],f=[];for(let g=0,w=u.length;g<w;g++){let A=u[g],M=i[g],_,G=c[g];if(M.mode===be.TRIANGLES||M.mode===be.TRIANGLE_STRIP||M.mode===be.TRIANGLE_FAN||M.mode===void 0){let P=r.isSkinnedMesh===!0,v=A.hasAttribute("skinIndex")&&A.hasAttribute("skinWeight");P&&v===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),_=P&&v?new yi(A,G):new ai(A,G),_.isSkinnedMesh===!0&&_.normalizeSkinWeights()}else if(M.mode===be.LINES)_=new si(A,G);else if(M.mode===be.LINE_STRIP)_=new ei(A,G);else if(M.mode===be.LINE_LOOP)_=new ni(A,G);else if(M.mode===be.POINTS)_=new pi(A,G);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+M.mode);Object.keys(_.geometry.morphAttributes).length>0&&Ri(_,r),_.name=t.createUniqueName(r.name||"mesh_"+e),Ae(_,r),M.extensions&&Fe(s,_,M),t.assignFinalMaterial(_),f.push(_)}for(let g=0,w=f.length;g<w;g++)t.associations.set(f[g],{meshes:e,primitives:g});if(f.length===1)return r.extensions&&Fe(s,f[0],r),f[0];let d=new Kt;r.extensions&&Fe(s,d,r),t.associations.set(d,{meshes:e});for(let g=0,w=f.length;g<w;g++)d.add(f[g]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new hi(oi.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new fi(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ae(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),i=s,o=[],a=[];for(let c=0,u=i.length;c<u;c++){let f=i[c];if(f){o.push(f);let d=new Mt;r!==null&&d.fromArray(r.array,c*16),a.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new xi(o,a)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,i=[],o=[],a=[],c=[],u=[];for(let f=0,d=s.channels.length;f<d;f++){let g=s.channels[f],w=s.samplers[g.sampler],A=g.target,M=A.node,_=s.parameters!==void 0?s.parameters[w.input]:w.input,G=s.parameters!==void 0?s.parameters[w.output]:w.output;A.node!==void 0&&(i.push(this.getDependency("node",M)),o.push(this.getDependency("accessor",_)),a.push(this.getDependency("accessor",G)),c.push(w),u.push(A))}return Promise.all([Promise.all(i),Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(u)]).then(function(f){let d=f[0],g=f[1],w=f[2],A=f[3],M=f[4],_=[];for(let P=0,v=d.length;P<v;P++){let D=d[P],V=g[P],k=w[P],L=A[P],z=M[P];if(D===void 0)continue;D.updateMatrix&&D.updateMatrix();let W=n._createAnimationTracks(D,V,k,L,z);if(W)for(let K=0;K<W.length;K++)_.push(W[K])}let G=new Hr(r,void 0,_);return Ae(G,s),G})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let i=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&i.traverse(function(o){if(o.isMesh)for(let a=0,c=s.weights.length;a<c;a++)o.morphTargetInfluences[a]=s.weights[a]}),i})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),i=[],o=s.children||[];for(let c=0,u=o.length;c<u;c++)i.push(n.getDependency("node",o[c]));let a=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(i),a]).then(function(c){let u=c[0],f=c[1],d=c[2];d!==null&&u.traverse(function(g){g.isSkinnedMesh&&g.bind(d,Pi)});for(let g=0,w=f.length;g<w;g++)u.add(f[g]);if(u.userData.pivot!==void 0&&f.length>0){let g=u.userData.pivot,w=f[0];u.pivot=new ze().fromArray(g),u.position.x-=g[0],u.position.y-=g[1],u.position.z-=g[2],w.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],i=r.name?s.createUniqueName(r.name):"",o=[],a=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return a&&o.push(a),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(r.isBone===!0?u=new Gr:c.length>1?u=new Kt:c.length===1?u=c[0]:u=new vs,u!==c[0])for(let f=0,d=c.length;f<d;f++)u.add(c[f]);if(r.name&&(u.userData.name=r.name,u.name=i),Ae(u,r),r.extensions&&Fe(n,u,r),r.matrix!==void 0){let f=new Mt;f.fromArray(r.matrix),u.applyMatrix4(f)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let f=s.associations.get(u);s.associations.set(u,{...f})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Kt;n.name&&(r.name=s.createUniqueName(n.name)),Ae(r,n),n.extensions&&Fe(t,r,n);let i=n.nodes||[],o=[];for(let a=0,c=i.length;a<c;a++)o.push(s.getDependency("node",i[a]));return Promise.all(o).then(function(a){for(let u=0,f=a.length;u<f;u++){let d=a[u];d.parent!==null?r.add(ts(d)):r.add(d)}let c=u=>{let f=new Map;for(let[d,g]of s.associations)(d instanceof Xt||d instanceof os)&&f.set(d,g);return u.traverse(d=>{let g=s.associations.get(d);g!=null&&f.set(d,g)}),f};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let i=[],o=e.name?e.name:e.uuid,a=[];function c(g){g.morphTargetInfluences&&a.push(g.name?g.name:g.uuid)}Ne[r.path]===Ne.weights?(c(e),e.isGroup&&e.children.forEach(c)):a.push(o);let u;switch(Ne[r.path]){case Ne.weights:u=rs;break;case Ne.rotation:u=is;break;case Ne.translation:case Ne.scale:u=as;break;default:switch(n.itemSize){case 1:u=rs;break;case 2:case 3:default:u=as;break}break}let f=s.interpolation!==void 0?_i[s.interpolation]:ms,d=this._getArrayFromAccessor(n);for(let g=0,w=a.length;g<w;g++){let A=new u(a[g]+"."+Ne[r.path],t.array,d,f);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(A),i.push(A)}return i}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Mn(t.constructor),s=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof is?wn:Et;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Ii(l,e,t){let n=e.attributes,s=new jr;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],a=o.min,c=o.max;if(a!==void 0&&c!==void 0){if(s.set(new ze(a[0],a[1],a[2]),new ze(c[0],c[1],c[2])),o.normalized){let u=Mn(Ze[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new ze,a=new ze;for(let c=0,u=r.length;c<u;c++){let f=r[c];if(f.POSITION!==void 0){let d=t.json.accessors[f.POSITION],g=d.min,w=d.max;if(g!==void 0&&w!==void 0){if(a.setX(Math.max(Math.abs(g[0]),Math.abs(w[0]))),a.setY(Math.max(Math.abs(g[1]),Math.abs(w[1]))),a.setZ(Math.max(Math.abs(g[2]),Math.abs(w[2]))),d.normalized){let A=Mn(Ze[d.componentType]);a.multiplyScalar(A)}o.max(a)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}l.boundingBox=s;let i=new vi;s.getCenter(i.center),i.radius=s.min.distanceTo(s.max)/2,l.boundingSphere=i}function hs(l,e,t){let n=e.attributes,s=[];function r(i,o){return t.getDependency("accessor",i).then(function(a){l.setAttribute(o,a)})}for(let i in n){let o=An[i]||i.toLowerCase();o in l.attributes||s.push(r(n[i],o))}if(e.indices!==void 0&&!l.index){let i=t.getDependency("accessor",e.indices).then(function(o){l.setIndex(o)});s.push(i)}return ss.workingColorSpace!==De&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ss.workingColorSpace}" not supported.`),Ae(l,e),Ii(l,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Ci(l,e.targets,t):l})}import{Box2 as Ni,BufferGeometry as Ui,CanvasTexture as Oi,ClampToEdgeWrapping as Bi,Color as Cs,DoubleSide as ws,FileLoader as ki,Float32BufferAttribute as En,Loader as Fi,Matrix3 as Me,MeshBasicMaterial as As,MirroredRepeatWrapping as zi,Path as Ms,RepeatWrapping as Hi,ShapePath as Ge,ShapeUtils as Gi,SRGBColorSpace as ji,Vector2 as se,Vector3 as je}from"three";var mt=ji,Cn=class l extends Fi{constructor(e){super(e),this.defaultDPI=90,this.defaultUnit="px"}load(e,t,n,s){let r=this,i=new ki(r.manager);i.setPriority(r.priority),i.setCache(r.cache),i.setPath(r.path),i.setRequestHeader(r.requestHeader),i.setWithCredentials(r.withCredentials),i.load(e,function(o){try{t(r.parse(o))}catch(a){s?s(a):console.error(a),r.manager.itemError(e)}},n,s)}parse(e){let t=this;function n(T,p){if(T.nodeType!==1)return;T.hasAttribute("filter")&&console.warn("THREE.SVGLoader: Filters are not supported.");let h=D(T),b=!1,U=null;switch(T.nodeName){case"svg":p=A(T,p);break;case"style":r(T);break;case"g":p=A(T,p);break;case"path":p=A(T,p),T.hasAttribute("d")&&(U=s(T));break;case"rect":p=A(T,p),U=a(T);break;case"polygon":p=A(T,p),U=c(T);break;case"polyline":p=A(T,p),U=u(T);break;case"circle":p=A(T,p),U=f(T);break;case"ellipse":p=A(T,p),U=d(T);break;case"line":p=A(T,p),U=g(T);break;case"defs":b=!0;break;case"use":p=A(T,p);let C=(T.getAttributeNS("http://www.w3.org/1999/xlink","href")||T.getAttribute("href")||"").substring(1),S=T.viewportElement.getElementById(C);S?n(S,p):console.warn("SVGLoader: 'use node' references non-existent node id: "+C);break;default:}if(U){p.fill!==void 0&&p.fill!=="none"&&!p.fill.startsWith("url")&&U.color.setStyle(p.fill,mt),L(U,le),te.push(U);let m=Object.assign({},p);m.strokeWidth=p.strokeWidth*Z(le),U.userData={node:T,style:m,transform:le.clone(),gradients:X}}let B=T.childNodes;for(let m=0;m<B.length;m++){let C=B[m];b&&C.nodeName!=="style"&&C.nodeName!=="defs"||n(C,p)}h&&(N.pop(),N.length>0?le.copy(N[N.length-1]):le.identity())}function s(T){let p=new Ge,h=new se,b=new se,U=new se,B=!1,m=T.getAttribute("d");if(m===""||m==="none")return null;let C=m.match(/[a-df-z][^a-df-z]*/ig);for(let S=0,R=C.length;S<R;S++){let I=C[S],O=I.charAt(0),j=I.slice(1).trim();B===!0&&(O!=="M"&&O!=="m"&&O!=="Z"&&O!=="z"&&p.moveTo(U.x,U.y),B=!1);let x;switch(O){case"M":x=_(j);for(let y=0,F=x.length;y<F;y+=2)h.x=x[y+0],h.y=x[y+1],b.x=h.x,b.y=h.y,y===0?p.moveTo(h.x,h.y):p.lineTo(h.x,h.y),y===0&&U.copy(h);break;case"H":x=_(j);for(let y=0,F=x.length;y<F;y++)h.x=x[y],b.x=h.x,b.y=h.y,p.lineTo(h.x,h.y);break;case"V":x=_(j);for(let y=0,F=x.length;y<F;y++)h.y=x[y],b.x=h.x,b.y=h.y,p.lineTo(h.x,h.y);break;case"L":x=_(j);for(let y=0,F=x.length;y<F;y+=2)h.x=x[y+0],h.y=x[y+1],b.x=h.x,b.y=h.y,p.lineTo(h.x,h.y);break;case"C":x=_(j);for(let y=0,F=x.length;y<F;y+=6)p.bezierCurveTo(x[y+0],x[y+1],x[y+2],x[y+3],x[y+4],x[y+5]),b.x=x[y+2],b.y=x[y+3],h.x=x[y+4],h.y=x[y+5];break;case"S":x=_(j);for(let y=0,F=x.length;y<F;y+=4)p.bezierCurveTo(M(h.x,b.x),M(h.y,b.y),x[y+0],x[y+1],x[y+2],x[y+3]),b.x=x[y+0],b.y=x[y+1],h.x=x[y+2],h.y=x[y+3];break;case"Q":x=_(j);for(let y=0,F=x.length;y<F;y+=4)p.quadraticCurveTo(x[y+0],x[y+1],x[y+2],x[y+3]),b.x=x[y+0],b.y=x[y+1],h.x=x[y+2],h.y=x[y+3];break;case"T":x=_(j);for(let y=0,F=x.length;y<F;y+=2){let fe=M(h.x,b.x),re=M(h.y,b.y);p.quadraticCurveTo(fe,re,x[y+0],x[y+1]),b.x=fe,b.y=re,h.x=x[y+0],h.y=x[y+1]}break;case"A":x=_(j,[3,4],7);for(let y=0,F=x.length;y<F;y+=7){if(x[y+5]==h.x&&x[y+6]==h.y)continue;let fe=h.clone();h.x=x[y+5],h.y=x[y+6],b.x=h.x,b.y=h.y,i(p,x[y],x[y+1],x[y+2],x[y+3],x[y+4],fe,h)}break;case"m":x=_(j);for(let y=0,F=x.length;y<F;y+=2)h.x+=x[y+0],h.y+=x[y+1],b.x=h.x,b.y=h.y,y===0?p.moveTo(h.x,h.y):p.lineTo(h.x,h.y),y===0&&U.copy(h);break;case"h":x=_(j);for(let y=0,F=x.length;y<F;y++)h.x+=x[y],b.x=h.x,b.y=h.y,p.lineTo(h.x,h.y);break;case"v":x=_(j);for(let y=0,F=x.length;y<F;y++)h.y+=x[y],b.x=h.x,b.y=h.y,p.lineTo(h.x,h.y);break;case"l":x=_(j);for(let y=0,F=x.length;y<F;y+=2)h.x+=x[y+0],h.y+=x[y+1],b.x=h.x,b.y=h.y,p.lineTo(h.x,h.y);break;case"c":x=_(j);for(let y=0,F=x.length;y<F;y+=6)p.bezierCurveTo(h.x+x[y+0],h.y+x[y+1],h.x+x[y+2],h.y+x[y+3],h.x+x[y+4],h.y+x[y+5]),b.x=h.x+x[y+2],b.y=h.y+x[y+3],h.x+=x[y+4],h.y+=x[y+5];break;case"s":x=_(j);for(let y=0,F=x.length;y<F;y+=4)p.bezierCurveTo(M(h.x,b.x),M(h.y,b.y),h.x+x[y+0],h.y+x[y+1],h.x+x[y+2],h.y+x[y+3]),b.x=h.x+x[y+0],b.y=h.y+x[y+1],h.x+=x[y+2],h.y+=x[y+3];break;case"q":x=_(j);for(let y=0,F=x.length;y<F;y+=4)p.quadraticCurveTo(h.x+x[y+0],h.y+x[y+1],h.x+x[y+2],h.y+x[y+3]),b.x=h.x+x[y+0],b.y=h.y+x[y+1],h.x+=x[y+2],h.y+=x[y+3];break;case"t":x=_(j);for(let y=0,F=x.length;y<F;y+=2){let fe=M(h.x,b.x),re=M(h.y,b.y);p.quadraticCurveTo(fe,re,h.x+x[y+0],h.y+x[y+1]),b.x=fe,b.y=re,h.x=h.x+x[y+0],h.y=h.y+x[y+1]}break;case"a":x=_(j,[3,4],7);for(let y=0,F=x.length;y<F;y+=7){if(x[y+5]==0&&x[y+6]==0)continue;let fe=h.clone();h.x+=x[y+5],h.y+=x[y+6],b.x=h.x,b.y=h.y,i(p,x[y],x[y+1],x[y+2],x[y+3],x[y+4],fe,h)}break;case"Z":case"z":p.currentPath.autoClose=!0,p.currentPath.curves.length>0&&(h.copy(U),p.currentPath.currentPoint.copy(h),B=!0);break;default:console.warn(I)}}return p}function r(T){if(!(!T.sheet||!T.sheet.cssRules||!T.sheet.cssRules.length))for(let p=0;p<T.sheet.cssRules.length;p++){let h=T.sheet.cssRules[p];if(h.type!==1)continue;let b=h.selectorText.split(/,/gm).filter(Boolean).map(B=>B.trim()),U={};for(let B=0;B<h.style.length;B++){let m=h.style[B];U[m]=h.style.getPropertyValue(m)}for(let B=0;B<b.length;B++)ne[b[B]]=Object.assign(ne[b[B]]||{},U)}}function i(T,p,h,b,U,B,m,C){if(p==0||h==0){T.lineTo(C.x,C.y);return}b=b*Math.PI/180,p=Math.abs(p),h=Math.abs(h);let S=(m.x-C.x)/2,R=(m.y-C.y)/2,I=Math.cos(b)*S+Math.sin(b)*R,O=-Math.sin(b)*S+Math.cos(b)*R,j=p*p,x=h*h,y=I*I,F=O*O,fe=y/j+F/x;if(fe>1){let Qe=Math.sqrt(fe);p=Qe*p,h=Qe*h,j=p*p,x=h*h}let re=j*F+x*y,Le=(j*x-re)/re,xe=Math.sqrt(Math.max(0,Le));U===B&&(xe=-xe);let oe=xe*p*O/h,ye=-xe*h*I/p,Se=Math.cos(b)*oe-Math.sin(b)*ye+(m.x+C.x)/2,Pe=Math.sin(b)*oe+Math.cos(b)*ye+(m.y+C.y)/2,qe=o(1,0,(I-oe)/p,(O-ye)/h),tt=o((I-oe)/p,(O-ye)/h,(-I-oe)/p,(-O-ye)/h)%(Math.PI*2);T.currentPath.absellipse(Se,Pe,p,h,qe,qe+tt,B===0,b)}function o(T,p,h,b){let U=T*h+p*b,B=Math.sqrt(T*T+p*p)*Math.sqrt(h*h+b*b),m=Math.acos(Math.max(-1,Math.min(1,U/B)));return T*b-p*h<0&&(m=-m),m}function a(T){let p=v(T.getAttribute("x")||0),h=v(T.getAttribute("y")||0),b=v(T.getAttribute("rx")||T.getAttribute("ry")||0),U=v(T.getAttribute("ry")||T.getAttribute("rx")||0),B=v(T.getAttribute("width")),m=v(T.getAttribute("height")),C=1-.551915024494,S=new Ge;return S.moveTo(p+b,h),S.lineTo(p+B-b,h),(b!==0||U!==0)&&S.bezierCurveTo(p+B-b*C,h,p+B,h+U*C,p+B,h+U),S.lineTo(p+B,h+m-U),(b!==0||U!==0)&&S.bezierCurveTo(p+B,h+m-U*C,p+B-b*C,h+m,p+B-b,h+m),S.lineTo(p+b,h+m),(b!==0||U!==0)&&S.bezierCurveTo(p+b*C,h+m,p,h+m-U*C,p,h+m-U),S.lineTo(p,h+U),(b!==0||U!==0)&&S.bezierCurveTo(p,h+U*C,p+b*C,h,p+b,h),S}function c(T){function p(B,m,C){let S=v(m),R=v(C);U===0?b.moveTo(S,R):b.lineTo(S,R),U++}let h=/([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(?:,|\s)([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)/g,b=new Ge,U=0;return T.getAttribute("points").replace(h,p),b.currentPath.autoClose=!0,b}function u(T){function p(B,m,C){let S=v(m),R=v(C);U===0?b.moveTo(S,R):b.lineTo(S,R),U++}let h=/([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(?:,|\s)([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)/g,b=new Ge,U=0;return T.getAttribute("points").replace(h,p),b.currentPath.autoClose=!1,b}function f(T){let p=v(T.getAttribute("cx")||0),h=v(T.getAttribute("cy")||0),b=v(T.getAttribute("r")||0),U=new Ms;U.absarc(p,h,b,0,Math.PI*2);let B=new Ge;return B.subPaths.push(U),B}function d(T){let p=v(T.getAttribute("cx")||0),h=v(T.getAttribute("cy")||0),b=v(T.getAttribute("rx")||0),U=v(T.getAttribute("ry")||0),B=new Ms;B.absellipse(p,h,b,U,0,Math.PI*2);let m=new Ge;return m.subPaths.push(B),m}function g(T){let p=v(T.getAttribute("x1")||0),h=v(T.getAttribute("y1")||0),b=v(T.getAttribute("x2")||0),U=v(T.getAttribute("y2")||0),B=new Ge;return B.moveTo(p,h),B.lineTo(b,U),B.currentPath.autoClose=!1,B}function w(T){let p="http://www.w3.org/1999/xlink",h=T.querySelectorAll("linearGradient, radialGradient"),b=["x1","y1","x2","y2","cx","cy","r","fx","fy","gradientUnits","gradientTransform","spreadMethod"],U={};for(let m of h){let C=m.getAttribute("id");if(!C)continue;let S={type:m.nodeName==="radialGradient"?"radialGradient":"linearGradient",attrs:{},stops:null,href:null},R=m.getAttributeNS(p,"href")||m.getAttribute("href")||"";R.startsWith("#")&&(S.href=R.substring(1));for(let O of b)m.hasAttribute(O)&&(S.attrs[O]=m.getAttribute(O));let I=m.querySelectorAll("stop");if(I.length>0){S.stops=[];for(let O of I){let j=O.getAttribute("stop-color");!j&&O.style&&(j=O.style["stop-color"]),j||(j="#000");let x=O.getAttribute("stop-opacity");(x===null||x==="")&&O.style&&(x=O.style["stop-opacity"]),x=x===null||x===""||x===void 0?1:Math.max(0,Math.min(1,parseFloat(x)));let y=Math.max(0,Math.min(1,parseFloat(O.getAttribute("offset")||"0")));S.stops.push({offset:y,color:j,opacity:x})}}U[C]=S}function B(m,C){let S=U[m];if(!S||C.has(m))return S;if(C.add(m),S.href&&U[S.href]){let R=B(S.href,C);if(R){S.stops||(S.stops=R.stops);for(let I in R.attrs)I in S.attrs||(S.attrs[I]=R.attrs[I])}}return S}for(let m in U)B(m,new Set);for(let m in U){let O=function(j){return typeof j!="string"?0:j.endsWith("%")?parseFloat(j)/100:v(j)},C=U[m],S=C.attrs,R=S.gradientUnits==="userSpaceOnUse"?"userSpaceOnUse":"objectBoundingBox",I={type:C.type,gradientUnits:R,spreadMethod:S.spreadMethod==="reflect"||S.spreadMethod==="repeat"?S.spreadMethod:"pad",gradientTransform:null,stops:(C.stops||[]).slice().sort((j,x)=>j.offset-x.offset)};if(S.gradientTransform&&(I.gradientTransform=new Me,k(S.gradientTransform,I.gradientTransform)),C.type==="linearGradient")I.x1=S.x1!==void 0?O(S.x1):0,I.y1=S.y1!==void 0?O(S.y1):0,I.x2=S.x2!==void 0?O(S.x2):R==="objectBoundingBox"?1:0,I.y2=S.y2!==void 0?O(S.y2):0;else{let j=R==="objectBoundingBox"?.5:0,x=R==="objectBoundingBox"?.5:0;I.cx=S.cx!==void 0?O(S.cx):j,I.cy=S.cy!==void 0?O(S.cy):j,I.r=S.r!==void 0?O(S.r):x,I.fx=S.fx!==void 0?O(S.fx):I.cx,I.fy=S.fy!==void 0?O(S.fy):I.cy}X[m]=I}}function A(T,p){p=Object.assign({},p);let h={};if(T.hasAttribute("class")){let m=T.getAttribute("class").split(/\s/).filter(Boolean).map(C=>C.trim());for(let C=0;C<m.length;C++)h=Object.assign(h,ne["."+m[C]])}T.hasAttribute("id")&&(h=Object.assign(h,ne["#"+T.getAttribute("id")]));function b(m,C,S){S===void 0&&(S=function(I){return I}),T.hasAttribute(m)&&(p[C]=S(T.getAttribute(m))),h[m]&&(p[C]=S(h[m])),T.style&&T.style[m]!==""&&(p[C]=S(T.style[m]))}function U(m){return Math.max(0,Math.min(1,v(m)))}function B(m){return Math.max(0,v(m))}return b("fill","fill"),b("fill-opacity","fillOpacity",U),b("fill-rule","fillRule"),b("opacity","opacity",U),b("stroke","stroke"),b("stroke-opacity","strokeOpacity",U),b("stroke-width","strokeWidth",B),b("stroke-linejoin","strokeLineJoin"),b("stroke-linecap","strokeLineCap"),b("stroke-miterlimit","strokeMiterLimit",B),b("visibility","visibility"),p}function M(T,p){return T-(p-T)}function _(T,p,h){if(typeof T!="string")throw new TypeError("Invalid input: "+typeof T);let b={SEPARATOR:/[ \t\r\n\,.\-+]/,WHITESPACE:/[ \t\r\n]/,DIGIT:/[\d]/,SIGN:/[-+]/,POINT:/\./,COMMA:/,/,EXP:/e/i,FLAGS:/[01]/},U=0,B=1,m=2,C=3,S=U,R=!0,I="",O="",j=[];function x(re,Le,xe){let oe=new SyntaxError('Unexpected character "'+re+'" at index '+Le+".");throw oe.partial=xe,oe}function y(){I!==""&&(O===""?j.push(Number(I)):j.push(Number(I)*Math.pow(10,Number(O)))),I="",O=""}let F,fe=T.length;for(let re=0;re<fe;re++){if(F=T[re],Array.isArray(p)&&p.includes(j.length%h)&&b.FLAGS.test(F)){S=B,I=F,y();continue}if(S===U){if(b.WHITESPACE.test(F))continue;if(b.DIGIT.test(F)||b.SIGN.test(F)){S=B,I=F;continue}if(b.POINT.test(F)){S=m,I=F;continue}b.COMMA.test(F)&&(R&&x(F,re,j),R=!0)}if(S===B){if(b.DIGIT.test(F)){I+=F;continue}if(b.POINT.test(F)){I+=F,S=m;continue}if(b.EXP.test(F)){S=C;continue}b.SIGN.test(F)&&I.length===1&&b.SIGN.test(I[0])&&x(F,re,j)}if(S===m){if(b.DIGIT.test(F)){I+=F;continue}if(b.EXP.test(F)){S=C;continue}b.POINT.test(F)&&I[I.length-1]==="."&&x(F,re,j)}if(S===C){if(b.DIGIT.test(F)){O+=F;continue}if(b.SIGN.test(F)){if(O===""){O+=F;continue}O.length===1&&b.SIGN.test(O)&&x(F,re,j)}}b.WHITESPACE.test(F)?(y(),S=U,R=!1):b.COMMA.test(F)?(y(),S=U,R=!0):b.SIGN.test(F)?(y(),S=B,I=F):b.POINT.test(F)?(y(),S=m,I=F):x(F,re,j)}return y(),j}let G=["mm","cm","in","pt","pc","px"],P={mm:{mm:1,cm:.1,in:1/25.4,pt:72/25.4,pc:6/25.4,px:-1},cm:{mm:10,cm:1,in:1/2.54,pt:72/2.54,pc:6/2.54,px:-1},in:{mm:25.4,cm:2.54,in:1,pt:72,pc:6,px:-1},pt:{mm:25.4/72,cm:2.54/72,in:1/72,pt:1,pc:6/72,px:-1},pc:{mm:25.4/6,cm:2.54/6,in:1/6,pt:72/6,pc:1,px:-1},px:{px:1}};function v(T){let p="px";if(typeof T=="string"||T instanceof String)for(let b=0,U=G.length;b<U;b++){let B=G[b];if(T.endsWith(B)){p=B,T=T.substring(0,T.length-B.length);break}}let h;return p==="px"&&t.defaultUnit!=="px"?h=P.in[t.defaultUnit]/t.defaultDPI:(h=P[p][t.defaultUnit],h<0&&(h=P[p].in*t.defaultDPI)),h*parseFloat(T)}function D(T){if(!(T.hasAttribute("transform")||T.nodeName==="use"&&(T.hasAttribute("x")||T.hasAttribute("y"))))return null;let p=V(T);return N.length>0&&p.premultiply(N[N.length-1]),le.copy(p),N.push(p),p}function V(T){let p=new Me;if(T.nodeName==="use"&&(T.hasAttribute("x")||T.hasAttribute("y"))){let h=v(T.getAttribute("x")||0),b=v(T.getAttribute("y")||0);p.makeTranslation(h,b)}return T.hasAttribute("transform")&&k(T.getAttribute("transform"),p),p}function k(T,p){let h=Q,b=T.split(")");for(let U=b.length-1;U>=0;U--){let B=b[U].trim();if(B==="")continue;let m=B.indexOf("("),C=B.length;if(m>0&&m<C){let S=B.slice(0,m),R=_(B.slice(m+1));switch(h.identity(),S){case"translate":if(R.length>=1){let I=R[0],O=0;R.length>=2&&(O=R[1]),h.makeTranslation(I,O)}break;case"rotate":if(R.length>=1){let I=0,O=0,j=0;I=R[0]*Math.PI/180,R.length>=3&&(O=R[1],j=R[2]),q.makeTranslation(-O,-j),$.makeRotation(I),ue.multiplyMatrices($,q),q.makeTranslation(O,j),h.multiplyMatrices(q,ue)}break;case"scale":if(R.length>=1){let I=R[0],O=I;R.length>=2&&(O=R[1]),h.makeScale(I,O)}break;case"skewX":R.length===1&&h.set(1,Math.tan(R[0]*Math.PI/180),0,0,1,0,0,0,1);break;case"skewY":R.length===1&&h.set(1,0,0,Math.tan(R[0]*Math.PI/180),1,0,0,0,1);break;case"matrix":R.length===6&&h.set(R[0],R[2],R[4],R[1],R[3],R[5],0,0,1);break}p.premultiply(h)}}return p}function L(T,p){function h(m){ee.set(m.x,m.y,1).applyMatrix3(p),m.set(ee.x,ee.y)}function b(m){let C=m.xRadius,S=m.yRadius,R=Math.cos(m.aRotation),I=Math.sin(m.aRotation),O=new je(C*R,C*I,0),j=new je(-S*I,S*R,0),x=O.applyMatrix3(p),y=j.applyMatrix3(p),F=Q.set(x.x,y.x,0,x.y,y.y,0,0,0,1),fe=q.copy(F).invert(),xe=$.copy(fe).transpose().multiply(fe).elements,oe=J(xe[0],xe[1],xe[4]),ye=Math.sqrt(oe.rt1),Se=Math.sqrt(oe.rt2);if(m.xRadius=1/ye,m.yRadius=1/Se,m.aRotation=Math.atan2(oe.sn,oe.cs),!((m.aEndAngle-m.aStartAngle)%(2*Math.PI)<Number.EPSILON)){let qe=q.set(ye,0,0,0,Se,0,0,0,1),tt=$.set(oe.cs,oe.sn,0,-oe.sn,oe.cs,0,0,0,1),Qe=qe.multiply(tt).multiply(F),yt=vt=>{let{x:Be,y:ke}=new je(Math.cos(vt),Math.sin(vt),0).applyMatrix3(Qe);return Math.atan2(ke,Be)};m.aStartAngle=yt(m.aStartAngle),m.aEndAngle=yt(m.aEndAngle),z(p)&&(m.aClockwise=!m.aClockwise)}}function U(m){let C=K(p),S=H(p);m.xRadius*=C,m.yRadius*=S;let R=C>Number.EPSILON?Math.atan2(p.elements[1],p.elements[0]):Math.atan2(-p.elements[3],p.elements[4]);m.aRotation+=R,z(p)&&(m.aStartAngle*=-1,m.aEndAngle*=-1,m.aClockwise=!m.aClockwise)}let B=T.subPaths;for(let m=0,C=B.length;m<C;m++){let R=B[m].curves;for(let I=0;I<R.length;I++){let O=R[I];O.isLineCurve?(h(O.v1),h(O.v2)):O.isCubicBezierCurve?(h(O.v0),h(O.v1),h(O.v2),h(O.v3)):O.isQuadraticBezierCurve?(h(O.v0),h(O.v1),h(O.v2)):O.isEllipseCurve&&(ie.set(O.aX,O.aY),h(ie),O.aX=ie.x,O.aY=ie.y,W(p)?b(O):U(O))}}}function z(T){let p=T.elements;return p[0]*p[4]-p[1]*p[3]<0}function W(T){let p=T.elements,h=p[0]*p[3]+p[1]*p[4];if(h===0)return!1;let b=K(T),U=H(T);return Math.abs(h/(b*U))>Number.EPSILON}function K(T){let p=T.elements;return Math.sqrt(p[0]*p[0]+p[1]*p[1])}function H(T){let p=T.elements;return Math.sqrt(p[3]*p[3]+p[4]*p[4])}function Z(T){let p=T.elements,h=p[0]*p[4]-p[1]*p[3];return Math.sqrt(Math.abs(h))}function J(T,p,h){let b,U,B,m,C,S=T+h,R=T-h,I=Math.sqrt(R*R+4*p*p);return S>0?(b=.5*(S+I),C=1/b,U=T*C*h-p*C*p):S<0?U=.5*(S-I):(b=.5*I,U=-.5*I),R>0?B=R+I:B=R-I,Math.abs(B)>2*Math.abs(p)?(C=-2*p/B,m=1/Math.sqrt(1+C*C),B=C*m):Math.abs(p)===0?(B=1,m=0):(C=-.5*B/p,B=1/Math.sqrt(1+C*C),m=C*B),R>0&&(C=B,B=-m,m=C),{rt1:b,rt2:U,cs:B,sn:m}}let te=[],ne={},X={},N=[],Q=new Me,q=new Me,$=new Me,ue=new Me,ie=new se,ee=new je,le=new Me,ce=new DOMParser().parseFromString(e,"image/svg+xml");return w(ce),n(ce.documentElement,{fill:"#000",fillOpacity:1,strokeOpacity:1,strokeWidth:1,strokeLineJoin:"miter",strokeLineCap:"butt",strokeMiterLimit:4}),{paths:te,gradients:X,xml:ce.documentElement}}static createFillMaterial(e){let t=e.userData.style;if(t.fill===void 0||t.fill==="none")return null;let n=e.color,s=null,r=_s.exec(t.fill);if(r){let o=e.userData.gradients&&e.userData.gradients[r[1]];s=Vi(o,e)}let i=new As({opacity:t.fillOpacity*(t.opacity||1),transparent:!0,side:ws,depthWrite:!1});return s!==null?i.map=s:i.color=n,i}static createStrokeMaterial(e){let t=e.userData.style;return t.stroke===void 0||t.stroke==="none"?null:(_s.test(t.stroke)&&console.warn("THREE.SVGLoader: Gradient strokes are not supported."),new As({color:new Cs().setStyle(t.stroke,mt),opacity:t.strokeOpacity*(t.opacity||1),transparent:!0,side:ws,depthWrite:!1}))}static createShapes(e){return console.warn("SVGLoader: createShapes() is deprecated. Use shapePath.toShapes() instead."),e.toShapes()}static getStrokeStyle(e,t,n,s,r){return e=e!==void 0?e:1,t=t!==void 0?t:"#000",n=n!==void 0?n:"miter",s=s!==void 0?s:"butt",r=r!==void 0?r:4,{strokeColor:t,strokeWidth:e,strokeLineJoin:n,strokeLineCap:s,strokeMiterLimit:r}}static pointsToStroke(e,t,n,s){let r=[],i=[],o=[];if(l.pointsToStrokeWithBuffers(e,t,n,s,r,i,o)===0)return null;let a=new Ui;return a.setAttribute("position",new En(r,3)),a.setAttribute("normal",new En(i,3)),a.setAttribute("uv",new En(o,2)),a}static pointsToStrokeWithBuffers(e,t,n,s,r,i,o,a){let c=new se,u=new se,f=new se,d=new se,g=new se,w=new se,A=new se,M=new se,_=new se,G=new se,P=new se,v=new se,D=new se,V=new se,k=new se,L=new se,z=new se;n=n!==void 0?n:12,s=s!==void 0?s:.001,a=a!==void 0?a:0,e=B(e);let W=e.length;if(W<2)return 0;let K=e[0].equals(e[W-1]),H,Z=e[0],J,te=t.strokeWidth/2,ne=1/(W-1),X=0,N,Q,q,$,ue=!1,ie=0,ee=a*3,le=a*2;ce(e[0],e[1],c).multiplyScalar(te),M.copy(e[0]).sub(c),_.copy(e[0]).add(c),G.copy(M),P.copy(_);for(let m=1;m<W;m++){H=e[m],m===W-1?K?J=e[1]:J=void 0:J=e[m+1];let C=c;if(ce(Z,H,C),f.copy(C).multiplyScalar(te),v.copy(H).sub(f),D.copy(H).add(f),N=X+ne,Q=!1,J!==void 0){ce(H,J,u),f.copy(u).multiplyScalar(te),V.copy(H).sub(f),k.copy(H).add(f),q=!0,f.subVectors(J,Z),C.dot(f)<0&&(q=!1),m===1&&(ue=q),f.subVectors(J,H),f.normalize();let S=Math.abs(C.dot(f));if(S>Number.EPSILON){let R=te/S;f.multiplyScalar(-R),d.subVectors(H,Z),g.copy(d).setLength(R).add(f),L.copy(g).negate();let I=g.length(),O=d.length();d.divideScalar(O),w.subVectors(J,H);let j=w.length();if(w.divideScalar(j),d.dot(L)<O&&w.dot(L)<j&&(Q=!0),z.copy(g).add(H),L.add(H),Q){let x=q?_:M,y=(z.x-x.x)*(L.y-x.y)-(z.y-x.y)*(L.x-x.x);(q&&y<0||!q&&y>0)&&L.copy(x)}switch($=!1,Q?q?(k.copy(L),D.copy(L)):(V.copy(L),v.copy(L)):p(),t.strokeLineJoin){case"bevel":h(q,Q,N);break;case"round":b(q,Q),q?T(H,v,V,N,0):T(H,k,D,N,1);break;case"miter":case"miter-clip":default:let x=te*t.strokeMiterLimit/I;if(x<1)if(t.strokeLineJoin!=="miter-clip"){h(q,Q,N);break}else b(q,Q),q?(w.subVectors(z,v).multiplyScalar(x).add(v),A.subVectors(z,V).multiplyScalar(x).add(V),E(v,N,0),E(w,N,0),E(H,N,.5),E(H,N,.5),E(w,N,0),E(A,N,0),E(H,N,.5),E(A,N,0),E(V,N,0)):(w.subVectors(z,D).multiplyScalar(x).add(D),A.subVectors(z,k).multiplyScalar(x).add(k),E(D,N,1),E(w,N,1),E(H,N,.5),E(H,N,.5),E(w,N,1),E(A,N,1),E(H,N,.5),E(A,N,1),E(k,N,1));else Q?(q?(E(_,X,1),E(M,X,0),E(z,N,0),E(_,X,1),E(z,N,0),E(L,N,1)):(E(_,X,1),E(M,X,0),E(z,N,1),E(M,X,0),E(L,N,0),E(z,N,1)),q?V.copy(z):k.copy(z)):q?(E(v,N,0),E(z,N,0),E(H,N,.5),E(H,N,.5),E(z,N,0),E(V,N,0)):(E(D,N,1),E(z,N,1),E(H,N,.5),E(H,N,.5),E(z,N,1),E(k,N,1)),$=!0;break}}else p()}else p();!K&&m===W-1&&U(e[0],G,P,q,!0,X),X=N,Z=H,M.copy(V),_.copy(k)}if(!K)U(H,v,D,q,!1,N);else if(Q&&r){let m=z,C=L;ue!==q&&(m=L,C=z),q?($||ue)&&(C.toArray(r,0*3),C.toArray(r,3*3),$&&m.toArray(r,1*3)):($||!ue)&&(C.toArray(r,1*3),C.toArray(r,3*3),$&&m.toArray(r,0*3))}if(r){let m=[new se,new se,new se],C=a*3;for(let S=C;S<ee;S+=9)m[0].set(r[S],r[S+1]),m[1].set(r[S+3],r[S+4]),m[2].set(r[S+6],r[S+7]),Gi.area(m)<0&&(r[S+3]=m[0].x,r[S+4]=m[0].y)}return ie;function ce(m,C,S){return S.subVectors(C,m),S.set(-S.y,S.x).normalize()}function E(m,C,S){r&&(r[ee]=m.x,r[ee+1]=m.y,r[ee+2]=0,i&&(i[ee]=0,i[ee+1]=0,i[ee+2]=1),ee+=3,o&&(o[le]=C,o[le+1]=S,le+=2)),ie+=3}function T(m,C,S,R,I){c.copy(C).sub(m).normalize(),u.copy(S).sub(m).normalize();let O=Math.PI,j=c.dot(u);Math.abs(j)<1&&(O=Math.abs(Math.acos(j))),O/=n,f.copy(C);for(let x=0,y=n-1;x<y;x++)d.copy(f).rotateAround(m,O),E(f,R,I),E(d,R,I),E(m,R,.5),f.copy(d);E(f,R,I),E(S,R,I),E(m,R,.5)}function p(){E(_,X,1),E(M,X,0),E(v,N,0),E(_,X,1),E(v,N,0),E(D,N,1)}function h(m,C,S){C?m?(E(_,X,1),E(M,X,0),E(v,N,0),E(_,X,1),E(v,N,0),E(L,N,1),E(v,S,0),E(V,S,0),E(L,S,.5)):(E(_,X,1),E(M,X,0),E(D,N,1),E(M,X,0),E(L,N,0),E(D,N,1),E(D,S,1),E(L,S,0),E(k,S,1)):m?(E(v,S,0),E(V,S,0),E(H,S,.5)):(E(D,S,1),E(k,S,0),E(H,S,.5))}function b(m,C){C&&(m?(E(_,X,1),E(M,X,0),E(v,N,0),E(_,X,1),E(v,N,0),E(L,N,1),E(v,X,0),E(H,N,.5),E(L,N,1),E(H,N,.5),E(V,X,0),E(L,N,1)):(E(_,X,1),E(M,X,0),E(D,N,1),E(M,X,0),E(L,N,0),E(D,N,1),E(D,X,1),E(L,N,0),E(H,N,.5),E(H,N,.5),E(L,N,0),E(k,X,1)))}function U(m,C,S,R,I,O){switch(t.strokeLineCap){case"round":I?T(m,S,C,O,.5):T(m,C,S,O,.5);break;case"square":if(I)c.subVectors(C,m),u.set(c.y,-c.x),f.addVectors(c,u).add(m),d.subVectors(u,c).add(m),R?(f.toArray(r,1*3),d.toArray(r,0*3),d.toArray(r,3*3)):(f.toArray(r,1*3),o[3*2+1]===1?d.toArray(r,3*3):f.toArray(r,3*3),d.toArray(r,0*3));else{c.subVectors(S,m),u.set(c.y,-c.x),f.addVectors(c,u).add(m),d.subVectors(u,c).add(m);let j=r.length;R?(f.toArray(r,j-1*3),d.toArray(r,j-2*3),d.toArray(r,j-4*3)):(d.toArray(r,j-2*3),f.toArray(r,j-1*3),d.toArray(r,j-4*3))}break;case"butt":default:break}}function B(m){let C=!1;for(let R=1,I=m.length-1;R<I;R++)if(m[R].distanceTo(m[R+1])<s){C=!0;break}if(!C)return m;let S=[];S.push(m[0]);for(let R=1,I=m.length-1;R<I;R++)m[R].distanceTo(m[R+1])>=s&&S.push(m[R]);return S.push(m[m.length-1]),S}}},_s=/^\s*url\(\s*(?:["']\s*)?#([^)'"\s]+)(?:\s*["'])?\s*\)\s*$/;function Vi(l,e,t=256){if(!l||!Array.isArray(l.stops)||l.stops.length===0)return null;let n=e.userData.transform,s=l.gradientUnits==="objectBoundingBox",r=null;if(s&&(r=Wi(e,n),r===null))return null;function i(f,d,g){g.set(f,d,1),l.gradientTransform&&g.applyMatrix3(l.gradientTransform),s&&g.set(r.minX+g.x*r.width,r.minY+g.y*r.height,1),n&&g.applyMatrix3(n)}let o=document.createElement("canvas"),a;if(l.type==="linearGradient"){o.width=t,o.height=1;let f=o.getContext("2d"),d=f.createLinearGradient(0,0,t,0);Es(d,l.stops),f.fillStyle=d,f.fillRect(0,0,t,1);let g=new je,w=new je;i(l.x1,l.y1,g),i(l.x2,l.y2,w);let A=w.x-g.x,M=w.y-g.y,_=A*A+M*M||1e-20,G=A/_,P=M/_,v=-(G*g.x+P*g.y);a=new Me().set(G,P,v,0,0,.5,0,0,1)}else{let f=l.cx,d=l.cy,g=l.fx,w=l.fy,A=l.r;if(l.gradientTransform){let L=new je;L.set(f,d,1).applyMatrix3(l.gradientTransform),f=L.x,d=L.y,L.set(g,w,1).applyMatrix3(l.gradientTransform),g=L.x,w=L.y}if(s&&(f=r.minX+f*r.width,d=r.minY+d*r.height,g=r.minX+g*r.width,w=r.minY+w*r.height,A=A*Math.sqrt((r.width*r.width+r.height*r.height)/2)),A<=0)return null;o.width=t,o.height=t;let M=o.getContext("2d"),_=f-A,G=d-A,P=2*A,v=t/P;M.setTransform(v,0,0,v,-_*v,-G*v);let D=M.createRadialGradient(g,w,0,f,d,A);Es(D,l.stops),M.fillStyle=D,M.fillRect(_,G,P,P);let V=n?n.clone().invert():new Me;a=new Me().set(1/P,0,-_/P,0,1/P,-G/P,0,0,1).multiply(V)}let c=new Oi(o);c.colorSpace=mt,c.flipY=!1,c.matrixAutoUpdate=!1,c.matrix=a;let u=l.spreadMethod==="reflect"?zi:l.spreadMethod==="repeat"?Hi:Bi;return c.wrapS=u,c.wrapT=u,c}function Wi(l,e){let t=e?e.clone().invert():null,n=new se,s=new Ni;for(let r of l.subPaths)for(let i of r.getPoints())n.copy(i),t&&n.applyMatrix3(t),s.expandByPoint(n);return s.isEmpty()?null:{minX:s.min.x,minY:s.min.y,width:s.max.x-s.min.x,height:s.max.y-s.min.y}}function Es(l,e){let t=new Cs;for(let n of e){let s=n.color;if(n.opacity<1){t.setStyle(n.color,mt);let r=/rgb\(([^)]+)\)/.exec(t.getStyle(mt));r&&(s=`rgba(${r[1]},${n.opacity})`)}l.addColorStop(Math.max(0,Math.min(1,n.offset)),s)}}import{FileLoader as Ki,Loader as Xi,ShapePath as qi}from"three";var Rn=class extends Xi{constructor(e){super(e)}load(e,t,n,s){let r=this,i=new Ki(this.manager);i.setPriority(this.priority),i.setCache(this.cache),i.setPath(this.path),i.setRequestHeader(this.requestHeader),i.setWithCredentials(this.withCredentials),i.load(e,function(o){let a=r.parse(JSON.parse(o));t&&t(a)},n,s)}parse(e){return new Je(e)}},Je=class{constructor(e){this.isFont=!0,this.type="Font",this.data=e}generateShapes(e,t=100,n="ltr"){let s=[],r=Qi(e,t,this.data,n);for(let i=0,o=r.length;i<o;i++)s.push(...r[i].toShapes());return s}};function Qi(l,e,t,n){let s=Array.from(l),r=e/t.resolution,i=(t.boundingBox.yMax-t.boundingBox.yMin+t.underlineThickness)*r,o=[],a=0,c=0;(n=="rtl"||n=="tb")&&s.reverse();for(let u=0;u<s.length;u++){let f=s[u];if(f===`
`)a=0,c-=i;else{let d=Yi(f,r,a,c,t);n=="tb"?(a=0,c+=t.ascender*r):a+=d.offsetX,o.push(d.path)}}return o}function Yi(l,e,t,n,s){let r=s.glyphs[l]||s.glyphs["?"];if(!r){console.error('THREE.Font: character "'+l+'" does not exists in font family '+s.familyName+".");return}let i=new qi,o,a,c,u,f,d,g,w;if(r.o){let A=r._cachedOutline||(r._cachedOutline=r.o.split(" "));for(let M=0,_=A.length;M<_;)switch(A[M++]){case"m":o=A[M++]*e+t,a=A[M++]*e+n,i.moveTo(o,a);break;case"l":o=A[M++]*e+t,a=A[M++]*e+n,i.lineTo(o,a);break;case"q":c=A[M++]*e+t,u=A[M++]*e+n,f=A[M++]*e+t,d=A[M++]*e+n,i.quadraticCurveTo(f,d,c,u);break;case"b":c=A[M++]*e+t,u=A[M++]*e+n,f=A[M++]*e+t,d=A[M++]*e+n,g=A[M++]*e+t,w=A[M++]*e+n,i.bezierCurveTo(f,d,g,w,c,u);break}}return{offsetX:r.ha*e,path:i}}import{ExtrudeGeometry as Zi}from"three";var Dn=class l extends Zi{constructor(e,t={}){let n=t.font;if(n===void 0)super();else{let s=n.generateShapes(e,t.size,t.direction);t.depth===void 0&&(t.depth=50),t.bevelThickness===void 0&&(t.bevelThickness=10),t.bevelSize===void 0&&(t.bevelSize=8),t.bevelEnabled===void 0&&(t.bevelEnabled=!1),super(s,t)}this.type="TextGeometry"}toJSON(){return super.toJSON()}static fromJSON(e){let t=e.options;return t.font=new Je(t.font.data),new l(t.text,t)}};import{BackSide as Ji,BoxGeometry as $i,InstancedMesh as eo,Mesh as Ve,MeshLambertMaterial as to,MeshStandardMaterial as Rs,PointLight as no,Scene as so,Object3D as ro}from"three";var Ln=class extends so{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new $i;e.deleteAttribute("uv");let t=new Rs({side:Ji}),n=new Rs,s=new no(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Ve(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let i=new eo(e,n,6),o=new ro;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),i.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),i.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),i.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),i.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),i.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),i.setMatrixAt(5,o.matrix),this.add(i);let a=new Ve(e,$e(50));a.position.set(-16.116,14.37,8.208),a.scale.set(.1,2.428,2.739),this.add(a);let c=new Ve(e,$e(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new Ve(e,$e(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let f=new Ve(e,$e(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let d=new Ve(e,$e(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let g=new Ve(e,$e(100));g.position.set(0,20,0),g.scale.set(1,.1,1),this.add(g)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function $e(l){return new to({color:0,emissive:16777215,emissiveIntensity:l})}import{Box3 as fo,InstancedInterleavedBuffer as ho,InterleavedBufferAttribute as Us,Line3 as po,MathUtils as mo,Matrix4 as go,Mesh as xo,Sphere as yo,Vector3 as Ue,Vector4 as gt}from"three";import{Box3 as Is,Float32BufferAttribute as Ds,InstancedBufferGeometry as io,InstancedInterleavedBuffer as Ls,InterleavedBufferAttribute as Ct,Sphere as oo,Vector3 as ao,WireframeGeometry as lo}from"three";var Ps=new Is,Rt=new ao,et=class extends io{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new Ds(e,3)),this.setAttribute("uv",new Ds(t,2))}applyMatrix4(e){let t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new Ls(t,6,1);return this.setAttribute("instanceStart",new Ct(n,3,0)),this.setAttribute("instanceEnd",new Ct(n,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new Ls(t,6,1);return this.setAttribute("instanceColorStart",new Ct(n,3,0)),this.setAttribute("instanceColorEnd",new Ct(n,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new lo(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Is);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),Ps.setFromBufferAttribute(t),this.boundingBox.union(Ps))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new oo),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let s=0;for(let r=0,i=e.count;r<i;r++)Rt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Rt)),Rt.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Rt));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}};import{ShaderLib as Dt,ShaderMaterial as co,UniformsLib as Lt,UniformsUtils as Ns,Vector2 as uo}from"three";Lt.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new uo},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};Dt.line={uniforms:Ns.merge([Lt.common,Lt.fog,Lt.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		float trimSegmentAlpha( const in vec4 start, const in vec4 end ) {

			// compute the interpolation factor needed to trim the segment so it terminates
			// between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column

			// we need different nearEstimate formula for reversed and default depth buffer
			// a is positive with a reversed depth buffer so it can be used for controlling the code flow
			float nearEstimate = ( a > 0.0 ) ? ( - b / ( a + 1.0 ) ) : ( - 0.5 * b / a );

			return ( nearEstimate - start.z ) / ( end.z - start.z );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef USE_DASH

				float lineDistanceStart = dashScale * instanceDistanceStart;
				float lineDistanceEnd = dashScale * instanceDistanceEnd;

			#endif

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( start, end );
					end.xyz = mix( start.xyz, end.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceEnd = mix( lineDistanceStart, lineDistanceEnd, alpha );

					#endif

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( end, start );
					start.xyz = mix( end.xyz, start.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceStart = mix( lineDistanceEnd, lineDistanceStart, alpha );

					#endif

				}

			}

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? lineDistanceStart : lineDistanceEnd;
				vUv = uv;

			#endif

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = perspective ? normalize( mix( start.xyz, end.xyz, 0.5 ) ) : vec3( 0.0, 0.0, - 1.0 );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;

				// only shift the depth of vertices in front of the camera (#35137)
				if ( clip.w > 0.0 ) clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			float alpha = opacity;
			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			#ifdef WORLD_UNITS

				float len;

				if ( isOrthographic ) {

					// View rays are parallel to the z axis so the distance reduces to camera-space XY
					vec2 lineDir = worldEnd.xy - worldStart.xy;
					float t = clamp( dot( worldPos.xy - worldStart.xy, lineDir ) / dot( lineDir, lineDir ), 0.0, 1.0 );
					len = length( worldStart.xy + lineDir * t - worldPos.xy );

				} else {

					// Find the closest points on the view ray and the line segment
					vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
					vec3 lineDir = worldEnd - worldStart;
					vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

					vec3 p1 = worldStart + lineDir * params.x;
					vec3 p2 = rayEnd * params.y;
					vec3 delta = p1 - p2;
					len = length( delta );

				}

				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};var We=class extends co{constructor(e){super({type:"LineMaterial",uniforms:Ns.clone(Dt.line.uniforms),vertexShader:Dt.line.vertexShader,fragmentShader:Dt.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0!==this.worldUnits&&(this.needsUpdate=!0),e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var Pn=new gt,Os=new Ue,Bs=new Ue,de=new gt,pe=new gt,_e=new gt,In=new Ue,Nn=new go,me=new po,ks=new Ue,Pt=new fo,It=new yo,Ee=new gt,Ce,Ke;function Fs(l,e,t){return Ee.set(0,0,-e,1).applyMatrix4(l.projectionMatrix),Ee.multiplyScalar(1/Ee.w),Ee.x=Ke/t.width,Ee.y=Ke/t.height,Ee.applyMatrix4(l.projectionMatrixInverse),Ee.multiplyScalar(1/Ee.w),Math.abs(Math.max(Ee.x,Ee.y))}function vo(l,e){let t=l.matrixWorld,n=l.geometry,s=n.attributes.instanceStart,r=n.attributes.instanceEnd,i=Math.min(n.instanceCount,s.count);for(let o=0,a=i;o<a;o++){me.start.fromBufferAttribute(s,o),me.end.fromBufferAttribute(r,o),me.applyMatrix4(t);let c=new Ue,u=new Ue;Ce.distanceSqToSegment(me.start,me.end,u,c),u.distanceTo(c)<Ke*.5&&e.push({point:u,pointOnLine:c,distance:Ce.origin.distanceTo(u),object:l,face:null,faceIndex:o,uv:null,uv1:null})}}function bo(l,e,t){let n=e.projectionMatrix,r=l.material.resolution,i=l.matrixWorld,o=l.geometry,a=o.attributes.instanceStart,c=o.attributes.instanceEnd,u=Math.min(o.instanceCount,a.count),f=-e.near;Ce.at(1,_e),_e.w=1,_e.applyMatrix4(e.matrixWorldInverse),_e.applyMatrix4(n),_e.multiplyScalar(1/_e.w),_e.x*=r.x/2,_e.y*=r.y/2,_e.z=0,In.copy(_e),Nn.multiplyMatrices(e.matrixWorldInverse,i);for(let d=0,g=u;d<g;d++){if(de.fromBufferAttribute(a,d),pe.fromBufferAttribute(c,d),de.w=1,pe.w=1,de.applyMatrix4(Nn),pe.applyMatrix4(Nn),de.z>f&&pe.z>f)continue;if(de.z>f){let P=de.z-pe.z,v=(de.z-f)/P;de.lerp(pe,v)}else if(pe.z>f){let P=pe.z-de.z,v=(pe.z-f)/P;pe.lerp(de,v)}de.applyMatrix4(n),pe.applyMatrix4(n),de.multiplyScalar(1/de.w),pe.multiplyScalar(1/pe.w),de.x*=r.x/2,de.y*=r.y/2,pe.x*=r.x/2,pe.y*=r.y/2,me.start.copy(de),me.start.z=0,me.end.copy(pe),me.end.z=0;let A=me.closestPointToPointParameter(In,!0);me.at(A,ks);let M=mo.lerp(de.z,pe.z,A),_=M>=-1&&M<=1,G=In.distanceTo(ks)<Ke*.5;if(_&&G){me.start.fromBufferAttribute(a,d),me.end.fromBufferAttribute(c,d),me.start.applyMatrix4(i),me.end.applyMatrix4(i);let P=new Ue,v=new Ue;Ce.distanceSqToSegment(me.start,me.end,v,P),t.push({point:v,pointOnLine:P,distance:Ce.origin.distanceTo(v),object:l,face:null,faceIndex:d,uv:null,uv1:null})}}}var Nt=class extends xo{constructor(e=new et,t=new We({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,s=new Float32Array(2*t.count);for(let i=0,o=0,a=t.count;i<a;i++,o+=2)Os.fromBufferAttribute(t,i),Bs.fromBufferAttribute(n,i),s[o]=o===0?0:s[o-1],s[o+1]=s[o]+Os.distanceTo(Bs);let r=new ho(s,2,1);return e.setAttribute("instanceDistanceStart",new Us(r,1,0)),e.setAttribute("instanceDistanceEnd",new Us(r,1,1)),this}raycast(e,t){let n=this.material.worldUnits,s=e.camera;if(s===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),n===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;let r=e.params.Line2!==void 0&&e.params.Line2.threshold||0;Ce=e.ray;let i=this.matrixWorld,o=this.geometry,a=this.material;Ke=a.linewidth+r,o.boundingSphere===null&&o.computeBoundingSphere(),It.copy(o.boundingSphere).applyMatrix4(i);let c;if(n)c=Ke*.5;else{let f=Math.max(s.near,It.distanceToPoint(Ce.origin));c=Fs(s,f,a.resolution)}if(It.radius+=c,Ce.intersectsSphere(It)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),Pt.copy(o.boundingBox).applyMatrix4(i);let u;if(n)u=Ke*.5;else{let f=Math.max(s.near,Pt.distanceToPoint(Ce.origin));u=Fs(s,f,a.resolution)}Pt.expandByScalar(u),Ce.intersectsBox(Pt)!==!1&&(n?vo(this,t):bo(this,s,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(Pn),this.material.uniforms.resolution.value.set(Pn.z,Pn.w))}};var xt=class extends et{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(e){let t=e.length-3,n=new Float32Array(2*t);for(let s=0;s<t;s+=3)n[2*s]=e[s],n[2*s+1]=e[s+1],n[2*s+2]=e[s+2],n[2*s+3]=e[s+3],n[2*s+4]=e[s+4],n[2*s+5]=e[s+5];return super.setPositions(n),this}setColors(e){let t=e.length-3,n=new Float32Array(2*t);for(let s=0;s<t;s+=3)n[2*s]=e[s],n[2*s+1]=e[s+1],n[2*s+2]=e[s+2],n[2*s+3]=e[s+3],n[2*s+4]=e[s+4],n[2*s+5]=e[s+5];return super.setColors(n),this}setFromPoints(e){let t=e.length-1,n=new Float32Array(6*t);for(let s=0;s<t;s++)n[6*s]=e[s].x,n[6*s+1]=e[s].y,n[6*s+2]=e[s].z||0,n[6*s+3]=e[s+1].x,n[6*s+4]=e[s+1].y,n[6*s+5]=e[s+1].z||0;return super.setPositions(n),this}fromLine(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}};var Un=class extends Nt{constructor(e=new xt,t=new We({color:Math.random()*16777215})){super(e,t),this.isLine2=!0,this.type="Line2"}};var On=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,s,r,i=.5*(Math.sqrt(3)-1),o=(e+t)*i,a=Math.floor(e+o),c=Math.floor(t+o),u=(3-Math.sqrt(3))/6,f=(a+c)*u,d=a-f,g=c-f,w=e-d,A=t-g,M,_;w>A?(M=1,_=0):(M=0,_=1);let G=w-M+u,P=A-_+u,v=w-1+2*u,D=A-1+2*u,V=a&255,k=c&255,L=this.perm[V+this.perm[k]]%12,z=this.perm[V+M+this.perm[k+_]]%12,W=this.perm[V+1+this.perm[k+1]]%12,K=.5-w*w-A*A;K<0?n=0:(K*=K,n=K*K*this._dot(this.grad3[L],w,A));let H=.5-G*G-P*P;H<0?s=0:(H*=H,s=H*H*this._dot(this.grad3[z],G,P));let Z=.5-v*v-D*D;return Z<0?r=0:(Z*=Z,r=Z*Z*this._dot(this.grad3[W],v,D)),70*(n+s+r)}noise3d(e,t,n){let s,r,i,o,c=(e+t+n)*.3333333333333333,u=Math.floor(e+c),f=Math.floor(t+c),d=Math.floor(n+c),g=1/6,w=(u+f+d)*g,A=u-w,M=f-w,_=d-w,G=e-A,P=t-M,v=n-_,D,V,k,L,z,W;G>=P?P>=v?(D=1,V=0,k=0,L=1,z=1,W=0):G>=v?(D=1,V=0,k=0,L=1,z=0,W=1):(D=0,V=0,k=1,L=1,z=0,W=1):P<v?(D=0,V=0,k=1,L=0,z=1,W=1):G<v?(D=0,V=1,k=0,L=0,z=1,W=1):(D=0,V=1,k=0,L=1,z=1,W=0);let K=G-D+g,H=P-V+g,Z=v-k+g,J=G-L+2*g,te=P-z+2*g,ne=v-W+2*g,X=G-1+3*g,N=P-1+3*g,Q=v-1+3*g,q=u&255,$=f&255,ue=d&255,ie=this.perm[q+this.perm[$+this.perm[ue]]]%12,ee=this.perm[q+D+this.perm[$+V+this.perm[ue+k]]]%12,le=this.perm[q+L+this.perm[$+z+this.perm[ue+W]]]%12,ce=this.perm[q+1+this.perm[$+1+this.perm[ue+1]]]%12,E=.6-G*G-P*P-v*v;E<0?s=0:(E*=E,s=E*E*this._dot3(this.grad3[ie],G,P,v));let T=.6-K*K-H*H-Z*Z;T<0?r=0:(T*=T,r=T*T*this._dot3(this.grad3[ee],K,H,Z));let p=.6-J*J-te*te-ne*ne;p<0?i=0:(p*=p,i=p*p*this._dot3(this.grad3[le],J,te,ne));let h=.6-X*X-N*N-Q*Q;return h<0?o=0:(h*=h,o=h*h*this._dot3(this.grad3[ce],X,N,Q)),32*(s+r+i+o)}noise4d(e,t,n,s){let r=this.grad4,i=this.simplex,o=this.perm,a=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,u,f,d,g,w,A=(e+t+n+s)*a,M=Math.floor(e+A),_=Math.floor(t+A),G=Math.floor(n+A),P=Math.floor(s+A),v=(M+_+G+P)*c,D=M-v,V=_-v,k=G-v,L=P-v,z=e-D,W=t-V,K=n-k,H=s-L,Z=z>W?32:0,J=z>K?16:0,te=W>K?8:0,ne=z>H?4:0,X=W>H?2:0,N=K>H?1:0,Q=Z+J+te+ne+X+N,q=i[Q][0]>=3?1:0,$=i[Q][1]>=3?1:0,ue=i[Q][2]>=3?1:0,ie=i[Q][3]>=3?1:0,ee=i[Q][0]>=2?1:0,le=i[Q][1]>=2?1:0,ce=i[Q][2]>=2?1:0,E=i[Q][3]>=2?1:0,T=i[Q][0]>=1?1:0,p=i[Q][1]>=1?1:0,h=i[Q][2]>=1?1:0,b=i[Q][3]>=1?1:0,U=z-q+c,B=W-$+c,m=K-ue+c,C=H-ie+c,S=z-ee+2*c,R=W-le+2*c,I=K-ce+2*c,O=H-E+2*c,j=z-T+3*c,x=W-p+3*c,y=K-h+3*c,F=H-b+3*c,fe=z-1+4*c,re=W-1+4*c,Le=K-1+4*c,xe=H-1+4*c,oe=M&255,ye=_&255,Se=G&255,Pe=P&255,qe=o[oe+o[ye+o[Se+o[Pe]]]]%32,tt=o[oe+q+o[ye+$+o[Se+ue+o[Pe+ie]]]]%32,Qe=o[oe+ee+o[ye+le+o[Se+ce+o[Pe+E]]]]%32,yt=o[oe+T+o[ye+p+o[Se+h+o[Pe+b]]]]%32,vt=o[oe+1+o[ye+1+o[Se+1+o[Pe+1]]]]%32,Be=.6-z*z-W*W-K*K-H*H;Be<0?u=0:(Be*=Be,u=Be*Be*this._dot4(r[qe],z,W,K,H));let ke=.6-U*U-B*B-m*m-C*C;ke<0?f=0:(ke*=ke,f=ke*ke*this._dot4(r[tt],U,B,m,C));let nt=.6-S*S-R*R-I*I-O*O;nt<0?d=0:(nt*=nt,d=nt*nt*this._dot4(r[Qe],S,R,I,O));let st=.6-j*j-x*x-y*y-F*F;st<0?g=0:(st*=st,g=st*st*this._dot4(r[yt],j,x,y,F));let rt=.6-fe*fe-re*re-Le*Le-xe*xe;return rt<0?w=0:(rt*=rt,w=rt*rt*this._dot4(r[vt],fe,re,Le,xe)),27*(u+f+d+g+w)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,s){return e[0]*t+e[1]*n+e[2]*s}_dot4(e,t,n,s,r){return e[0]*t+e[1]*n+e[2]*s+e[3]*r}};import{MathUtils as To}from"three";var{lerp:Xe}=To,ge=[151,160,137,91,90,15,131,13,201,95,96,53,194,233,7,225,140,36,103,30,69,142,8,99,37,240,21,10,23,190,6,148,247,120,234,75,0,26,197,62,94,252,219,203,117,35,11,32,57,177,33,88,237,149,56,87,174,20,125,136,171,168,68,175,74,165,71,134,139,48,27,166,77,146,158,231,83,111,229,122,60,211,133,230,220,105,92,41,55,46,245,40,244,102,143,54,65,25,63,161,1,216,80,73,209,76,132,187,208,89,18,169,200,196,135,130,116,188,159,86,164,100,109,198,173,186,3,64,52,217,226,250,124,123,5,202,38,147,118,126,255,82,85,212,207,206,59,227,47,16,58,17,182,189,28,42,223,183,170,213,119,248,152,2,44,154,163,70,221,153,101,155,167,43,172,9,129,22,39,253,19,98,108,110,79,113,224,232,178,185,112,104,218,246,97,228,251,34,242,193,238,210,144,12,191,179,162,241,81,51,145,235,249,14,239,107,49,192,214,31,181,199,106,157,184,84,204,176,115,121,50,45,127,4,150,254,138,236,205,93,222,114,67,29,24,72,243,141,128,195,78,66,215,61,156,180];for(let l=0;l<256;l++)ge[256+l]=ge[l];function Bn(l){return l*l*l*(l*(l*6-15)+10)}function Oe(l,e,t,n){let s=l&15,r=s<8?e:t,i=s<4?t:s==12||s==14?e:n;return(s&1?-r:r)+(s&2?-i:i)}var kn=class{noise(e,t,n){let s=Math.floor(e),r=Math.floor(t),i=Math.floor(n),o=s&255,a=r&255,c=i&255;e-=s,t-=r,n-=i;let u=e-1,f=t-1,d=n-1,g=Bn(e),w=Bn(t),A=Bn(n),M=ge[o]+a,_=ge[M]+c,G=ge[M+1]+c,P=ge[o+1]+a,v=ge[P]+c,D=ge[P+1]+c;return Xe(Xe(Xe(Oe(ge[_],e,t,n),Oe(ge[v],u,t,n),g),Xe(Oe(ge[G],e,f,n),Oe(ge[D],u,f,n),g),w),Xe(Xe(Oe(ge[_+1],e,t,d),Oe(ge[v+1],u,t,d),g),Xe(Oe(ge[G+1],e,f,d),Oe(ge[D+1],u,f,d),g),w),A)}};export{Ht as AfterimagePass,Gt as BokehPass,es as BufferGeometryUtils,Ot as EffectComposer,wr as FXAAShader,Je as Font,Rn as FontLoader,$t as GLTFLoader,kn as ImprovedNoise,Un as Line2,xt as LineGeometry,We as LineMaterial,zt as OutputPass,Ar as RGBShiftShader,Bt as RenderPass,Ln as RoomEnvironment,Cn as SVGLoader,it as ShaderPass,On as SimplexNoise,Dn as TextGeometry,lt as UnrealBloomPass};
