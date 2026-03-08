import {
    createBrowserRouter,
    createRoutesFromElements,
    Route,
} from "react-router-dom";

import { Layout } from "./pages/Layout";
import Contacts from "./pages/Contacts";
import AddContact from "./pages/AddContact";

const router = createBrowserRouter(
    createRoutesFromElements(
        <Route path="/" element={<Layout />}>
            <Route index element={<Contacts />} />
            <Route path="/add" element={<AddContact />} />
            <Route path="/add/:id" element={<AddContact />} />
        </Route>
    )
);

export default router;
