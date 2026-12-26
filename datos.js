/* ============================================================
   CONFIGURACIÓN
   Número de WhatsApp: código de país + número, SOLO dígitos
   (sin +, espacios ni guiones). Ejemplo EE. UU.: "13051234567"
   ============================================================ */
const WHATSAPP_NUMERO = "5355854359";

/* Fotos de referencia de Unsplash (se cargan desde internet).
   Para usar una foto propia: { src: "imagenes/mi-foto.jpg", titulo: "..." } */
const u = (id) => "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=800&q=70";

/* ============================================================
   DATOS DE CATEGORÍAS Y GALERÍA
   Para agregar fotos: pon el archivo en /imagenes y añade una
   línea { src, titulo } dentro de la categoría que quieras.
   Para una categoría nueva: copia un bloque y cambia "slug".
   ============================================================ */
const CATEGORIAS = [
    {
        slug: "realista",
        nombre: "Realista",
        descripcion: "Retratos, calaveras y sombras con profundidad. Detalle fotográfico trabajado en negro y gris.",
        fotos: [
            { src: u("1775565928016-140246e5c1bb"), titulo: "Retrato en el muslo" },
            { src: u("1595246344716-5c9b563f11fe"), titulo: "Flores en el brazo" },
            { src: u("1595118772604-edf07a80054e"), titulo: "Floral blanco y rojo" },
            { src: u("1570168983832-8989dae1522e"), titulo: "Brazo en escala de grises" },
            { src: u("1709094269206-cc77802ab4e0"), titulo: "Retrato de mascota" },
            { src: u("1547754145-ef9ff306e3f3"), titulo: "Bíceps musical" },
            { src: u("1562962230-16e4623d36e6"), titulo: "Floral en grises" },
            { src: u("1562379825-415aea84ebcf"), titulo: "Flor en negro" },
            { src: u("1778837224447-8f3b265035eb"), titulo: "Dragón a color" },
            { src: u("1585303390830-874c989ce8f1"), titulo: "Rosa roja en la mano" }
        ]
    },
    {
        slug: "minimalista",
        nombre: "Minimalista",
        descripcion: "Líneas finas y diseños pequeños. Menos es más: ideales para tu primer tatuaje.",
        fotos: [
            { src: u("1627960630431-270d04164a22"), titulo: "Detalle en la muñeca" },
            { src: u("1542727365-19732a80dcfd"), titulo: "Brazo y muñeca" },
            { src: u("1614174487989-10fc7b5382a9"), titulo: "Antebrazo discreto" },
            { src: u("1508764356915-704089a634e2"), titulo: "Corazón en la muñeca" },
            { src: u("1595862645152-2f32bd80ce1d"), titulo: "Frase corta" },
            { src: u("1514466219469-a6a5c8525beb"), titulo: "Ave en el hombro" },
            { src: u("1676007312758-55bcbe7ced09"), titulo: "Trazo fino en el brazo" },
            { src: u("1559577638-ccfeeb3eca64"), titulo: "Rosa delicada" },
            { src: u("1508800716-b37c017b7a79"), titulo: "Detalle en la mano" },
            { src: u("1720440130086-8c003abedacb"), titulo: "Arcoíris" }
        ]
    },
    {
        slug: "mangas",
        nombre: "Mangas",
        descripcion: "Personajes y escenas inspiradas en el manga y el anime, con trazo limpio y contraste fuerte.",
        fotos: [
            { src: u("1581833971358-2c8b550f87b3"), titulo: "Rostro estilo anime" },
            { src: u("1755973707174-47be69f3d037"), titulo: "Chica con boina" },
            { src: u("1767297864548-3d493a01ecb6"), titulo: "Tocado floral" },
            { src: u("1773449522038-d89cde42e038"), titulo: "Zorro místico" },
            { src: u("1761129386720-82a53e04d9b7"), titulo: "Figura con sombrero" },
            { src: u("1767955437721-83060c297305"), titulo: "Aura azul" },
            { src: u("1780919075372-05d0b49f6d70"), titulo: "Carita a mano" },
            { src: u("1786727018732-4c619160e803"), titulo: "Mural rosa" },
            { src: u("1777730039560-fcf332c7f756"), titulo: "Pared manga" },
            { src: u("1723242017542-6273e0115435"), titulo: "Dragón japonés" }
        ]
    },
    {
        slug: "tribales",
        nombre: "Tribales",
        descripcion: "Patrones simétricos en negro sólido con raíces ancestrales. Fuerza y presencia en cada trazo.",
        fotos: [
            { src: u("1759806919529-7db386dd4741"), titulo: "Geométrico en piernas" },
            { src: u("1765467766300-c45a8daef4ac"), titulo: "Tribal en abdomen" },
            { src: u("1765467766275-9d68e1702c18"), titulo: "Tribal frontal" },
            { src: u("1779404421733-5015076a266f"), titulo: "Brazos ornamentales" },
            { src: u("1584184804569-a8e0e80d44eb"), titulo: "Pierna en blanco y negro" },
            { src: u("1777151324838-877bd5f30a86"), titulo: "Cráneo con marcas tribales" },
            { src: u("1676491595680-cfb67487b6c7"), titulo: "Pecho tatuado" },
            { src: u("1536829241834-528a91a8b28e"), titulo: "Tatuaje facial" },
            { src: u("1676491629365-4696e3901f9a"), titulo: "Guerrero" },
            { src: u("1676491595733-6a8f4eaabde7"), titulo: "Composición en el torso" }
        ]
    },
    {
        slug: "angeles",
        nombre: "Ángeles",
        descripcion: "Querubines, alas y simbología clásica. Un estilo delicado con mucho carácter.",
        fotos: [
            { src: u("1572702416711-902ec877386d"), titulo: "Ángel verde" },
            { src: u("1663605392178-540bca77c2ba"), titulo: "Ángel con cruz" },
            { src: u("1786709287840-d6de3883ef1f"), titulo: "Alas de piedra" },
            { src: u("1559366682-b24d010f6d65"), titulo: "Ángel clásico" },
            { src: u("1610633706070-fec011042351"), titulo: "Ángel con vara" },
            { src: u("1762174867518-64b24d2bac59"), titulo: "Ángel oscuro" },
            { src: u("1558690295-5dc6a19d8327"), titulo: "Relieve angelical" },
            { src: u("1758651794755-465d25631649"), titulo: "Ángel de mármol" },
            { src: u("1775309678950-4d087e17d140"), titulo: "Ángel en reposo" },
            { src: u("1682211759824-ad063a61e7cb"), titulo: "Ángel entre nubes" }
        ]
    },
    {
        slug: "blackwork",
        nombre: "Blackwork",
        descripcion: "Negro sólido, alto contraste y composiciones audaces. Piezas pensadas para destacar.",
        fotos: [
            { src: u("1759247943688-5d47a84dd615"), titulo: "Brazos completos" },
            { src: u("1759247943094-38c725526a5d"), titulo: "Espalda y brazos" },
            { src: u("1769107418962-ec5ecd084014"), titulo: "Brazos en negro" },
            { src: u("1605647533135-51b5906087d0"), titulo: "Manga oscura" },
            { src: u("1659693707379-f7b696d92011"), titulo: "Composición densa" },
            { src: u("1770112035323-b8da0cdefa00"), titulo: "Alto contraste" },
            { src: u("1543244128-30d70d41e2a9"), titulo: "Manga completa" },
            { src: u("1479767574301-a01c78234a0c"), titulo: "Antebrazo sólido" },
            { src: u("1641402027551-6a2fbf05b356"), titulo: "Brazo y guitarra" },
            { src: u("1601848714157-d845bb5c11ff"), titulo: "Negro y rojo" }
        ]
    }
];
