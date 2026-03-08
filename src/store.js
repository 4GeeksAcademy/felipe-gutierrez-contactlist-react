export const initialStore = () => {
    return {
        contactos: [] // 
    };
};

export default function storeReducer(store, action = {}) {
    switch (action.type) {

        case "set_contactos":
            return { 
                ...store, 
                contactos: Array.isArray(action.payload) ? action.payload : [] 
            };

     
        case "agregar_contacto":
            return { 
                ...store, 
                contactos: [...store.contactos, action.payload] 
            };

   
        case "actualizar_contacto":
            return {
                ...store,
                contactos: store.contactos.map(c =>
                    c.id === action.payload.id ? action.payload : c
                )
            };


        case "eliminar_contacto":
            return {
                ...store,
                contactos: store.contactos.filter(c => c.id !== action.payload)
            };


        default:
            return store;
    }
}