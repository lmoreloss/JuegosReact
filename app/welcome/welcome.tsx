import { useState, useEffect } from "react";

export function Welcome() {
  //Portada de los juegos. Tienen que tener el orden en los tres arreglos
  const covers = [
    "https://image.api.playstation.com/vulcan/ap/rnd/202501/2115/cadb8f4c0e96d1f406a81cda594e290c86bf283722d04aa5.png",
    "https://cdn1.epicgames.com/offer/a14a02aa3c8143729605eaf7c93d7501/EGS_Battlefield6_BattlefieldStudios_S2_1200x1600-a88625a836120c55650c83d17a010c25",
    "https://upload.wikimedia.org/wikipedia/en/0/05/Silksong.jpg",
  ];
  //Textos a mostrar
  const textos = [
    "El Dragon Oscuro ha resucitado, solo un Ninja del Clan Cuervo puede terminar el ciclo",
    "Destruccion, tanques, jets. Battlefield regresa con una capa de pintura nueva. Alistate",
    "Adentrate en Pharloom y sigue la historia en Hollow Knight Silksong",
  ];
  //QR's de los juegos
  const qrs = ["qr-codeNG4.png", "qr-codeBF6.png", "qr-codeHK2.png"];
  //
  //Cada cuanto tiempo cambia
  const tiempoCambio = 4000;
  //
  //Cuanto tiempo dura el fade
  const duracionFade = 500;
  //
  //Poner los estados iniciales
  const [source, setSource] = useState(
    "https://image.api.playstation.com/vulcan/ap/rnd/202501/2115/cadb8f4c0e96d1f406a81cda594e290c86bf283722d04aa5.png"
  );
  const [cambiarIMG, setCambiarIMG] = useState(0);
  const [texto, setTexto] = useState(
    "El Dragon Oscuro ha resucitado, solo un Ninja del Clan Cuervo puede terminar el ciclo"
  );
  const [qr, setQR] = useState("/qr-codeNG4.png");
  const [haceFade, setHaceFade] = useState(false);
  const [haceHover, setHaceHover] = useState(false);

  useEffect(() => {
    let timer: string | number | NodeJS.Timeout | undefined;
    //Si el estado de haceHover es falso, se ejecuta el intervalo de tiempo para cambiar las imagenes, etc.
    if (!haceHover) {
      timer = setInterval(() => {
        //Reproducir animacion de fade in
        setHaceFade(true);
        //Esperar a que termine la dureacion de la animacion y aumentar el estado numero de cambiarIMG, desde
        //0 hasta n, donde n es el tamaño de los arreglos (especificamente, el de QR's)
        setTimeout(() => {
          setCambiarIMG((valorActual) => {
            if (valorActual >= qrs.length - 1) {
              return 0;
            } else {
              return valorActual + 1;
            }
          });
          //Quitar la animacion
          setHaceFade(false);
        }, duracionFade);
        //Siempre que haceHover sea falso, ejecutar esta funcion cada tiempoCambio milisegundos
      }, tiempoCambio);
    }
    //Eliminar el timer
    return () => clearInterval(timer);
  }, [haceHover, duracionFade, qrs.length, tiempoCambio]);
  //Cambiar las imagenes, textos, QR, etc
  useEffect(() => {
    setSource(covers[cambiarIMG]);
    setTexto(textos[cambiarIMG]);
    setQR(qrs[cambiarIMG]);
  }, [cambiarIMG]);
  return (
    <main className="flex items-center justify-center pt-16 pb-4">
      <div className="flex-1 flex flex-col items-center gap-8 min-h-0">
        <header className="flex flex-col items-center gap-1">
          <p className="text-4xl">テレビゲーム</p>
          <div className="w-[250px] max-w-[100vw] p-4">
            {/* Linea de abajo reemplzar por scroll de juegos */}
            <img
              src={source}
              alt="React Router"
              className={`hidden w-full dark:block max-h-[250px] aspect-square elemento ${haceFade ? "fade" : ""}`}
              style={{ transition: `opacity ${duracionFade}ms ease-in-out` }}
              onMouseEnter={() => setHaceHover(true)}
              onMouseLeave={() => setHaceHover(false)}
              id="imgTest"
            />
          </div>
        </header>
        <div className="flex max-w-[300px] w-full space-y-6 px-4">
          <nav className="rounded-3xl border border-gray-200 p-3 dark:border-gray-700 space-y-4">
            {/* line de abajo cambiar por descripcion */}
            <p
              className={`leading-6 text-gray-700 dark:text-gray-200 text-center elemento ${haceFade ? "fade" : ""}`}
              style={{ transition: `opacity ${duracionFade}ms ease-in-out` }}
              onMouseEnter={() => setHaceHover(true)}
              onMouseLeave={() => setHaceHover(false)}
            >
              {texto}
            </p>
            <img
              src={qr}
              alt="React Router"
              className={`hidden w-25 dark:block mx-auto elemento ${haceFade ? "fade" : ""}`}
              style={{ transition: `opacity ${duracionFade}ms ease-in-out` }}
              onMouseEnter={() => setHaceHover(true)}
              onMouseLeave={() => setHaceHover(false)}
            />
          </nav>
        </div>
      </div>
    </main>
  );
}
