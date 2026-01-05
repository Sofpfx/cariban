(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [
		{name:"index_atlas_1", frames: [[0,996,883,86],[885,996,883,86],[1485,0,112,86],[1485,88,112,86],[1485,176,112,86],[1485,264,112,86],[750,0,733,994],[0,0,748,994]]}
];


(lib.AnMovieClip = function(){
	this.actionFrames = [];
	this.gotoAndPlay = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndPlay.call(this,positionOrLabel);
	}
	this.play = function(){
		cjs.MovieClip.prototype.play.call(this);
	}
	this.gotoAndStop = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndStop.call(this,positionOrLabel);
	}
	this.stop = function(){
		cjs.MovieClip.prototype.stop.call(this);
	}
}).prototype = p = new cjs.MovieClip();
// symbols:



(lib.CachedBmp_6 = function() {
	this.initialize(ss["index_atlas_1"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_5 = function() {
	this.initialize(ss["index_atlas_1"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_4 = function() {
	this.initialize(ss["index_atlas_1"]);
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_3 = function() {
	this.initialize(ss["index_atlas_1"]);
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_2 = function() {
	this.initialize(ss["index_atlas_1"]);
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_1 = function() {
	this.initialize(ss["index_atlas_1"]);
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.Capadevector = function() {
	this.initialize(ss["index_atlas_1"]);
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.Capadevector_1 = function() {
	this.initialize(ss["index_atlas_1"]);
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.Cincooou = function() {
	this.initialize(img.Cincooou);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,2360,1640);


(lib.Destruido = function() {
	this.initialize(img.Destruido);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,2360,1640);


(lib.Dioses1 = function() {
	this.initialize(img.Dioses1);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,2360,1640);


(lib.Mar1 = function() {
	this.initialize(img.Mar1);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,2360,1640);


(lib.Mar1treeeesis = function() {
	this.initialize(img.Mar1treeeesis);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,2360,1640);


(lib.Niebla1 = function() {
	this.initialize(img.Niebla1);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,2360,1640);


(lib.btnsiguiente = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Capa_1
	this.instance = new lib.Capadevector_1();
	this.instance.setTransform(0,0,0.0473,0.0564);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,35.4,56.1);


(lib.btnjugar = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// texto
	this.instance = new lib.CachedBmp_5();
	this.instance.setTransform(16.65,16.1,0.5,0.5);

	this.instance_1 = new lib.CachedBmp_6();
	this.instance_1.setTransform(16.65,16.1,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},2).wait(1));

	// fondo
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#003366").s().p("Egi/AF1IAArpMBF/AAAIAALpg");
	this.shape.setTransform(223.975,37.325);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF6699").s().p("Egi/AF1IAArpMBF/AAAIAALpg");
	this.shape_1.setTransform(223.975,37.325);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#990099").s().p("Egi/AF1IAArpMBF/AAAIAALpg");
	this.shape_2.setTransform(223.975,37.325);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape}]}).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape_2}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,458.2,74.7);


(lib.btnatras = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Capa_1
	this.instance = new lib.Capadevector();
	this.instance.setTransform(0,0,0.0473,0.0564);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,34.7,56.1);


// stage content:
(lib.cinematica_juego = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this.actionFrames = [0,1,2,3,4,5];
	// timeline functions:
	this.frame_0 = function() {
		this.stop();
		
		this.siguiente1.addEventListener("click", ira1.bind(this));
		
		function ira1()
		{
			this.gotoAndStop(1);
		}
	}
	this.frame_1 = function() {
		this.siguiente1.addEventListener("click", ira2.bind(this));
		
		function ira2()
		{
			this.gotoAndStop(2);
		}
		
		
		
		this.atras.addEventListener("click", atras0.bind(this));
		
		function atras0()
		{
			this.gotoAndStop(0);
		}
	}
	this.frame_2 = function() {
		this.siguiente1.addEventListener("click", ira3.bind(this));
		
		function ira3()
		{
			this.gotoAndStop(3);
		}
		
		
		
		this.atras.addEventListener("click", atras1.bind(this));
		
		function atras1()
		{
			this.gotoAndStop(1);
		}
	}
	this.frame_3 = function() {
		this.siguiente1.addEventListener("click", ira4.bind(this));
		
		function ira4()
		{
			this.gotoAndStop(4);
		}
		
		
		
		this.atras.addEventListener("click", atras2.bind(this));
		
		function atras2()
		{
			this.gotoAndStop(2);
		}
	}
	this.frame_4 = function() {
		this.atras.addEventListener("click", atras3.bind(this));
		
		function atras3()
		{
			this.gotoAndStop(3);
		}
		
		
		this.siguiente1.addEventListener("click", ira5.bind(this));
		
		function ira5()
		{
			this.gotoAndStop(5);
		}
	}
	this.frame_5 = function() {
		this.atras.addEventListener("click", atras4.bind(this));
		
		function atras4()
		{
			this.gotoAndStop(4);
		}
		
		
		/* Hacer clic para ir a página Web
		Al hacer clic en la instancia del símbolo especificado, la dirección URL se carga en una nueva ventana del navegador.
		
		Instrucciones:
		1. Reemplace http://www.adobe.com por la dirección URL que desee.
		      Conserve las comillas ("").
		*/
		
		this.bntjuego.addEventListener("click", iraljuego);
		
		function iraljuego() {
			window.open("Cariban.html", "_blank");
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1).call(this.frame_1).wait(1).call(this.frame_2).wait(1).call(this.frame_3).wait(1).call(this.frame_4).wait(1).call(this.frame_5).wait(1));

	// BTN
	this.siguiente1 = new lib.btnsiguiente();
	this.siguiente1.name = "siguiente1";
	this.siguiente1.setTransform(882.7,596.1,1,1,0,0,0,17.7,28.1);
	new cjs.ButtonHelper(this.siguiente1, 0, 1, 1);

	this.atras = new lib.btnatras();
	this.atras.name = "atras";
	this.atras.setTransform(819.3,596.1,1,1,0,0,0,17.3,28.1);
	new cjs.ButtonHelper(this.atras, 0, 1, 1);

	this.bntjuego = new lib.btnjugar();
	this.bntjuego.name = "bntjuego";
	this.bntjuego.setTransform(468,353.3,1,1,0,0,0,224,37.3);
	new cjs.ButtonHelper(this.bntjuego, 0, 1, 2);

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("AAAl0IAALp");
	this.shape.setTransform(666.6,353.325);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.atras,p:{x:819.3,y:596.1}},{t:this.siguiente1,p:{x:882.7,y:596.1}}]}).to({state:[{t:this.atras,p:{x:848.65,y:50.9}},{t:this.siguiente1,p:{x:912.05,y:50.9}}]},3).to({state:[{t:this.atras,p:{x:818,y:581.85}},{t:this.siguiente1,p:{x:881.4,y:581.85}}]},1).to({state:[{t:this.shape},{t:this.atras,p:{x:818,y:581.85}},{t:this.bntjuego}]},1).wait(1));

	// NumPaginas
	this.instance = new lib.Mar1();
	this.instance.setTransform(-10,-34,0.411,0.411);

	this.instance_1 = new lib.CachedBmp_1();
	this.instance_1.setTransform(20.65,580.55,0.5,0.5);

	this.instance_2 = new lib.Mar1treeeesis();
	this.instance_2.setTransform(0,0,0.4097,0.4098);

	this.instance_3 = new lib.CachedBmp_2();
	this.instance_3.setTransform(20.65,580.55,0.5,0.5);

	this.instance_4 = new lib.Dioses1();
	this.instance_4.setTransform(-8,-16,0.4135,0.4135);

	this.instance_5 = new lib.Destruido();
	this.instance_5.setTransform(-20,-28,0.4203,0.4203);

	this.instance_6 = new lib.CachedBmp_3();
	this.instance_6.setTransform(20.65,580.55,0.5,0.5);

	this.instance_7 = new lib.Cincooou();
	this.instance_7.setTransform(2,-13,0.4101,0.4102);

	this.instance_8 = new lib.CachedBmp_4();
	this.instance_8.setTransform(20.65,580.55,0.5,0.5);

	this.instance_9 = new lib.Niebla1();
	this.instance_9.setTransform(0,0,0.4081,0.4081);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).to({state:[{t:this.instance_3},{t:this.instance_2}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_6},{t:this.instance_5}]},1).to({state:[{t:this.instance_8},{t:this.instance_7}]},1).to({state:[{t:this.instance_9}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(460,286,512,386);
// library properties:
lib.properties = {
	id: '7F9E8ED38FA0EA4E83E4E94319756E10',
	width: 960,
	height: 640,
	fps: 12,
	color: "#66FFFF",
	opacity: 1.00,
	manifest: [
		{src:"images/Cincooou.png?1767646702001", id:"Cincooou"},
		{src:"images/Destruido.png?1767646702001", id:"Destruido"},
		{src:"images/Dioses1.png?1767646702001", id:"Dioses1"},
		{src:"images/Mar1.png?1767646702001", id:"Mar1"},
		{src:"images/Mar1treeeesis.png?1767646702001", id:"Mar1treeeesis"},
		{src:"images/Niebla1.png?1767646702001", id:"Niebla1"},
		{src:"images/index_atlas_1.png?1767646701869", id:"index_atlas_1"}
	],
	preloads: []
};



// bootstrap callback support:

(lib.Stage = function(canvas) {
	createjs.Stage.call(this, canvas);
}).prototype = p = new createjs.Stage();

p.setAutoPlay = function(autoPlay) {
	this.tickEnabled = autoPlay;
}
p.play = function() { this.tickEnabled = true; this.getChildAt(0).gotoAndPlay(this.getTimelinePosition()) }
p.stop = function(ms) { if(ms) this.seek(ms); this.tickEnabled = false; }
p.seek = function(ms) { this.tickEnabled = true; this.getChildAt(0).gotoAndStop(lib.properties.fps * ms / 1000); }
p.getDuration = function() { return this.getChildAt(0).totalFrames / lib.properties.fps * 1000; }

p.getTimelinePosition = function() { return this.getChildAt(0).currentFrame / lib.properties.fps * 1000; }

an.bootcompsLoaded = an.bootcompsLoaded || [];
if(!an.bootstrapListeners) {
	an.bootstrapListeners=[];
}

an.bootstrapCallback=function(fnCallback) {
	an.bootstrapListeners.push(fnCallback);
	if(an.bootcompsLoaded.length > 0) {
		for(var i=0; i<an.bootcompsLoaded.length; ++i) {
			fnCallback(an.bootcompsLoaded[i]);
		}
	}
};

an.compositions = an.compositions || {};
an.compositions['7F9E8ED38FA0EA4E83E4E94319756E10'] = {
	getStage: function() { return exportRoot.stage; },
	getLibrary: function() { return lib; },
	getSpriteSheet: function() { return ss; },
	getImages: function() { return img; }
};

an.compositionLoaded = function(id) {
	an.bootcompsLoaded.push(id);
	for(var j=0; j<an.bootstrapListeners.length; j++) {
		an.bootstrapListeners[j](id);
	}
}

an.getComposition = function(id) {
	return an.compositions[id];
}


an.makeResponsive = function(isResp, respDim, isScale, scaleType, domContainers) {		
	var lastW, lastH, lastS=1;		
	window.addEventListener('resize', resizeCanvas);		
	resizeCanvas();		
	function resizeCanvas() {			
		var w = lib.properties.width, h = lib.properties.height;			
		var iw = window.innerWidth, ih=window.innerHeight;			
		var pRatio = window.devicePixelRatio || 1, xRatio=iw/w, yRatio=ih/h, sRatio=1;			
		if(isResp) {                
			if((respDim=='width'&&lastW==iw) || (respDim=='height'&&lastH==ih)) {                    
				sRatio = lastS;                
			}				
			else if(!isScale) {					
				if(iw<w || ih<h)						
					sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==1) {					
				sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==2) {					
				sRatio = Math.max(xRatio, yRatio);				
			}			
		}
		domContainers[0].width = w * pRatio * sRatio;			
		domContainers[0].height = h * pRatio * sRatio;
		domContainers.forEach(function(container) {				
			container.style.width = w * sRatio + 'px';				
			container.style.height = h * sRatio + 'px';			
		});
		stage.scaleX = pRatio*sRatio;			
		stage.scaleY = pRatio*sRatio;
		lastW = iw; lastH = ih; lastS = sRatio;            
		stage.tickOnUpdate = false;            
		stage.update();            
		stage.tickOnUpdate = true;		
	}
}
an.handleSoundStreamOnTick = function(event) {
	if(!event.paused){
		var stageChild = stage.getChildAt(0);
		if(!stageChild.paused){
			stageChild.syncStreamSounds();
		}
	}
}


})(createjs = createjs||{}, AdobeAn = AdobeAn||{});
var createjs, AdobeAn;