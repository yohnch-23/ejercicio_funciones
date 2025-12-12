//Triangulo
function perimetrotriangulo(){
    let LadoA = document.getElementById("LadoA").value;
    let LadoB = document.getElementById("LadoB").value;
    let LadoC = document.getElementById("LadoC").value;

    let perimetro = parseFloat (LadoA) + parseFloat (LadoB) + parseFloat (LadoC);
    alert("El perimetro del triangulo es: " + perimetro);
}

function areatriangulo(){
    let Base = document.getElementById("Base").value;
    let Altura = document.getElementById("Altura").value;

    let area = (parseFloat (Base) * parseFloat (Altura)) / 2;
    alert("El area del triangulo es: " + area);
}

function volumentriangulo(){
    let AreaBase = document.getElementById("AreaBase").value;
    let Haltura = document.getElementById("Haltura").value;

    let volumen = parseFloat (AreaBase) * parseFloat (Haltura);
    alert("El volumen del triangulo es: " + volumen);
}

//Paralelogramo

function perimetroparalelogramo(){
    let Lado1 = document.getElementById("Lado1").value;
    let Lado2 = document.getElementById("Lado2").value;

    let perimetroP = 2 * (parseFloat (Lado1) + parseFloat (Lado2));
    alert("El perimetro del paralelogramo es: " + perimetroP);
}

function areaparalelogramo(){
    let Base2 = document.getElementById("Base2").value;
    let Altura2 = document.getElementById("Altura2").value;

    let area2 = parseFloat (Base2) * parseFloat (Altura2);
    alert("El area del paralelogramo es: " + area2);
}

function volumenparalelogramo(){
    let Base3 = document.getElementById("Base3").value;
    let Altura3 = document.getElementById("Altura3").value;
    let Lado3 = document.getElementById("Lado3").value;

    let volumen3 = parseFloat (Base3) * parseFloat (Altura3) * parseFloat (Lado3);
    alert("El volumen del paralelogramo es: " + volumen3);
}

//Rectangulo

function perimetrorectangulo(){
    let Base4 = document.getElementById("Base4").value;
    let Altura4 = document.getElementById("Altura4").value;

    let perimetro2 = 2 * (parseFloat(Base4) + parseFloat (Altura4));
    alert("El perimetro del rectangulo es: " + perimetro2);
}

function arearectangulo(){
    let Base5 = document.getElementById("Base5").value;
    let Altura5 = document.getElementById("Altura5").value;

    let area3 = parseFloat (Base5) * parseFloat (Altura5);
    alert("El area del rectangulo es: " + area3);
}

function volumenrectangulo(){
    let Ancho = document.getElementById("Ancho").value;
    let Alto = document.getElementById("Alto").value;
    let Largo = document.getElementById("Largo").value;

    let volumen4 = parseFloat (Ancho) * parseFloat (Alto) * parseFloat (Largo);
    alert("El volumen del rectangulo es: " + volumen4);
}

//Cuadrado

function perimetrocuadrado(){
    let Lado3 = document.getElementById("Lado3").value;

    let perimetro3 = 4 * parseFloat (Lado3);
    alert("El perimetro del cuadrado es: " + perimetro3);
}

function areacuadrado(){
    let Lado4 = document.getElementById("Lado4").value;

    let area4 = Math.pow(Lado4, 2);
    alert("El area del cuadrado es: " + area4);
}

function volumencuadrado(){
    let Lado5 = document.getElementById("Lado5").value;

    let volumen5 = Math.pow(Lado5, 3);
    alert("El volumen del cuadrado es: " + volumen5);
}

//Rombo

function perimetrorombo(){
    let Lado6 = document.getElementById("Lado6").value;

    let perimetro4 = 4 * parseFloat (Lado6);
    alert("El perimetro del rombo es: " + perimetro4);
}

function arearombo(){
    let diagonal1 = document.getElementById("diago1").value;
    let diagonal2 = document.getElementById("diago2").value;

    let area5 = (parseFloat (diagonal1) * parseFloat (diagonal2)) / 2;
    alert("El area del rombo es: " + area5);
}

//Cometa

function perimetrocometa(){
    let Base6 = document.getElementById("Base6").value;
    let Altura6 = document.getElementById("Altura6").value;

    let perimetro5 = (parseFloat (Base6) + parseFloat (Altura6)) * 2;
    alert("El perimetro del cometa es: " + perimetro5);
}

function areacometa(){
    let diagonal3 = document.getElementById("diago3").value;
    let diagonal4 = document.getElementById("diago4").value;

    let area6 = (parseFloat (diagonal3) * parseFloat (diagonal4)) / 2;
    alert("El area del cometa es: " + area6);
}

//Trapecio

function perimetrotrapecio(){
    let basemayor = document.getElementById("basemayor").value;
    let basemenor = document.getElementById("basemenor").value;
    let lado7 = document.getElementById("lado7").value;
    let lado8 = document.getElementById("lado8").value;

    let perimetro6 = parseFloat (basemayor) + parseFloat (basemenor) + parseFloat (lado7) + parseFloat (lado8);
    alert("El perimetro del trapecio es: " + perimetro6);
}

function areatrapecio(){
    let basemayor2 = document.getElementById("basemayor2").value;
    let basemenor2 = document.getElementById("basemenor2").value;
    let Altura7 = document.getElementById("Altura7").value;

    let area7 = ((parseFloat (basemayor2) + parseFloat (basemenor2)) * parseFloat (Altura7)) / 2;
    alert("El area del trapecio es: " + area7);
}

//Circulo

function perimetrocirculo(){
    let radio = document.getElementById("radio").value;

    let perimetro7 = 2 * parseFloat (radio) * Math.PI;
    alert("El perimetro del circulo es: " + perimetro7);
}

function areacirculo(){
    let radio2 = document.getElementById("radio2").value;

    let area8 = Math.pow(radio2, 2) * Math.PI;
    alert("El area del circulo es: " + area8);
}

//Cubo

function perimetrocubo(){
    let arista = document.getElementById("arista").value;

    let perimetro8 = parseFloat (arista) * 12;
    alert("El perimetro del cubo es: " + perimetro8);
}

function areacubo(){
    let arista2 = document.getElementById("arista2").value;

    let area9 = Math.pow(arista2, 2) * 6;
    alert("El area del cubo es: " + area9);
}

function volumencubo(){
    let lado9 = document.getElementById("lado9").value;

    let volumen6 = Math.pow(lado9, 3);
    alert("El volumen del cubo es: " + volumen6);
}

//Paralelepipedo

function perimetroparalelepipedo(){
    let largo2 = document.getElementById("largo2").value;
    let ancho2 = document.getElementById("ancho2").value;
    let alto2 = document.getElementById("alto2").value;

    let perimetro9 = (parseFloat (largo2) + parseFloat (ancho2) + parseFloat (alto2)) * 4;
    alert("El perimetro del paralelepipedo es: " + perimetro9);
}

function areaparalelepipedo(){
    let largo3 = document.getElementById("largo3").value;
    let ancho3 = document.getElementById("ancho3").value;
    let alto3 = document.getElementById("alto3").value;

    let area10 = (2*(parseFloat (largo3) * parseFloat (ancho3)) + (2*(parseFloat (largo3) * parseFloat (alto3))) + (2*(parseFloat (ancho3) * parseFloat (alto3))));
    alert("el area del paralelepipedo es: " + area10);
} 

function volumenparalelepipedo(){
    let largo4 = document.getElementById("largo4").value;
    let ancho4 = document.getElementById("ancho4").value;
    let alto4 = document.getElementById("alto4").value;

    let volumen7 = (parseFloat (largo4) * parseFloat (ancho4) * parseFloat (alto4));
    alert("El volumen del paralelepipedo es: " + volumen7);
} 

//Cilindro

function perimetrocilindro(){
    let diametro2 = document.getElementById("diametro2").value;
    
    let perimetro10 = (parseFloat (diametro2) * Math.PI);
    alert("El perimetro del cilindro es: " + perimetro10);
}

function areacilindro(){
    let radio3 = document.getElementById("radio3").value;
    let altura6 = document.getElementById("altura6").value;

    let area11 = (2 * Math.PI * parseFloat (radio3) * (parseFloat (radio3) + parseFloat (altura6)));
    alert("El area del cilindro es: " + area11);
}

function volumencilindro(){
    let radio4 = document.getElementById("radio4").value;
    let altura7 = document.getElementById("altura7").value;

    let volumen8 = (Math.PI * Math.pow (radio4, 2) * parseFloat (altura7));
    alert("El volumen del cilindro es: " + volumen8);
}

//Esfera

function areaesfera(){
    let radio5 = document.getElementById("radio5").value;

    let area12 = 4 * (Math.PI * Math.pow (radio5, 2));
    alert("El area de la esfera es: " + area12);
}

function volumenesfera(){
    let radio6 = document.getElementById("radio6").value;

    let volumen9 = (Math.pow (radio6, 3) * Math.PI) * 4/3;
    alert("El volumen de la esfera es: " + volumen9);
}

//Cono
function perimetrocono(){
    let radio7 = document.getElementById("radio7").value;

    let perimetro11 = (parseFloat (radio7) * Math.PI) * 2;
    alert("El perimetro del cono es: " + perimetro11);
}

function volumencono(){
    let radio8 = document.getElementById("radio8").value;
    let altura9 = document.getElementById("altura9").value;

    let volumen10 = (Math.pow (radio8, 2) * Math.PI * parseFloat (altura9)) * 1/3;
    alert("El volumen del cono es: " + volumen10);   
}

