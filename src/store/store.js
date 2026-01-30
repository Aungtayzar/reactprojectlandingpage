import { configureStore } from "@reduxjs/toolkit";
import clientsayReducer from "./clientsaySlice";
import contactFormReducer from "./contactFormSlice";
import furnitureReducer from "./furnitureSlice";
import customerReducer from "./customerSlice";
import propertyReducer from "./propertySlice";
import serviceReducer from "./serviceSlice";
export default configureStore({
    reducer: {
        customersays: clientsayReducer,
        contactforms: contactFormReducer,
        furnitures: furnitureReducer,
        customers: customerReducer,
        properties: propertyReducer,
        services: serviceReducer,
    },
});
