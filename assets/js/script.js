/* --- ARREGLOS DE OBJETOS (DATOS) --- */
const propiedades_venta = [
    {
        nombre: 'Apartamento de lujo en zona exclusiva',
        src: 'https://fotos.perfil.com/2018/09/21/trim/950/534/nueva-york-09212018-366965.jpg',
        descripcion: 'Este apartamento de lujo está ubicado en una exclusiva zona residencial',
        ubicacion: '123 Luxury Lane, Prestige Suburb, CA 45678',
        habitaciones: 4,
        costo: 5000,
        smoke: false,
        pets: false
    },
    {
        nombre: 'Apartamento acogedor en la montaña',
        src: 'https://cdn.bioguia.com/embed/3d0fb0142790e6b90664042cbafcb1581427139/furgoneta.jpg',
        descripcion: 'Este apartamento acogedor está situado en lo alto de una montaña con impresionantes vistas',
        ubicacion: '789 Mountain Road, Summit Peaks, CA 23456',
        habitaciones: 2,
        costo: 1200,
        smoke: true,
        pets: true
    },
    {
        nombre: 'Penthouse de lujo con terraza panorámica',
        src: 'https://resizer.glanacion.com/resizer/fhK-tSVag_8UGJjPMgWrspslPoU=/768x0/filters:quality(80)/cloudfront-us-east-1.images.arcpublishing.com/lanacionar/CUXVMXQE4JD5XIXX4X3PDZAVMY.jpg',
        descripcion: 'Este penthouse de lujo ofrece una terraza panorámica con vistas espectaculares',
        ubicacion: '567 Skyline Avenue, Skyview City, CA 56789',
        habitaciones: 3,
        costo: 4500,
        smoke: false,
        pets: true
    },
    {
        nombre: 'Casa colonial clásica',
        src: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b91d?ixlib=rb-4.0.3&auto=format&fit=crop&w=768&q=80',
        descripcion: 'Hermosa casa estilo colonial con amplio jardín',
        ubicacion: '890 Old Street, Historic Town, CA 98765',
        habitaciones: 5,
        costo: 3800,
        smoke: true,
        pets: false
    }
];

const propiedades_alquiler = [
    {
        nombre: 'Apartamento en el centro de la ciudad',
        src: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80',
        descripcion: 'Este apartamento de 2 habitaciones está ubicado en el corazón de la ciudad, cerca de todo.',
        ubicacion: '123 Main Street, Anytown, CA 91234',
        habitaciones: 2,
        costo: 2000,
        smoke: false,
        pets: true
    },
    {
        nombre: 'Apartamento luminoso con vista al mar',
        src: 'https://images.unsplash.com/photo-1669071192880-0a94316e6e09?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80',
        descripcion: 'Este hermoso apartamento ofrece una vista impresionante al mar',
        ubicacion: '456 Ocean Avenue, Seaside Town, CA 56789',
        habitaciones: 3,
        costo: 2500,
        smoke: true,
        pets: true
    },
    {
        nombre: 'Condominio moderno en zona residencial',
        src: 'https://images.unsplash.com/photo-1567496898669-ee935f5f647a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
        descripcion: 'Este elegante condominio moderno está ubicado en una tranquila zona residencial',
        ubicacion: '123 Main Street, Anytown, CA 91234',
        habitaciones: 2,
        costo: 2200,
        smoke: false,
        pets: false
    },
    {
        nombre: 'Loft industrial chic',
        src: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80',
        descripcion: 'Espacio abierto estilo industrial con techos altos',
        ubicacion: '101 Factory Lane, Art District, CA 45123',
        habitaciones: 1,
        costo: 1800,
        smoke: true,
        pets: false
    }
];


/* --- FUNCIONES DE RENDERIZADO --- */

/**
 * Renderiza propiedades en un contenedor HTML.
 * @param {Array} propiedades - Arreglo de objetos con datos.
 * @param {string} containerId - ID del elemento HTML donde renderizar.
 * @param {number} limite - Cantidad máxima de propiedades a mostrar (opcional).
 */
function renderPropiedades(propiedades, containerId, limite = propiedades.length) {
    const container = document.getElementById(containerId);
    
    // Validamos que el contenedor exista en la página actual para evitar errores
    if (!container) return;

    let html = '';

    // Iteramos solo hasta el límite solicitado (slice no modifica el array original)
    const propiedadesAFiltrar = propiedades.slice(0, limite);

    for (const propiedad of propiedadesAFiltrar) {
        // Lógica para Fumar (Ternario)
        const smokeHtml = propiedad.smoke 
            ? `<p class="text-success"><i class="fas fa-smoking"></i> Permitido fumar</p>`
            : `<p class="text-danger"><i class="fas fa-smoking-ban"></i> No se permite fumar</p>`;

        // Lógica para Mascotas (Ternario)
        const petsHtml = propiedad.pets
            ? `<p class="text-success"><i class="fas fa-paw"></i> Mascotas permitidas</p>`
            : `<p class="text-danger"><i class="fas fa-ban"></i> No se permiten mascotas</p>`;

        html += `
            <div class="card">
                <img src="${propiedad.src}" alt="${propiedad.nombre}">
                <div class="card-body">
                    <h5 class="card-title">${propiedad.nombre}</h5>
                    <p class="card-text">${propiedad.descripcion}</p>
                    <p><i class="fas fa-map-marker-alt"></i> ${propiedad.ubicacion}</p>
                    <p><i class="fas fa-bed"></i> ${propiedad.habitaciones} Habitaciones | <i class="fas fa-dollar-sign"></i> ${propiedad.costo}</p>
                    
                    <div class="status-item">${smokeHtml}</div>
                    <div class="status-item">${petsHtml}</div>
                </div>
            </div>
        `;
    }

    container.innerHTML = html;
}

/* --- EJECUCIÓN --- */

// Renderizamos venta: Si existe #venta-container, mostramos max 3 (Index) o todas (Página Venta)
// Detectamos en qué página estamos según el ID del contenedor
if (document.getElementById('venta-index')) {
    renderPropiedades(propiedades_venta, 'venta-index', 3);
    renderPropiedades(propiedades_alquiler, 'alquiler-index', 3);
} else {
    // Estamos en las páginas individuales
    renderPropiedades(propiedades_venta, 'venta-todas');
    renderPropiedades(propiedades_alquiler, 'alquiler-todas');
}