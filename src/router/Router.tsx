import { BrowserRouter, Routes, Route } from "react-router-dom";
import Top from "../components/pages/Top";
import User from "../components/pages/User";
import DefaultLayout from "../components/templates/DefaultLayout";
import HeaderOnly from "../components/templates/HeaderOnly";


const Router = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/"
                    element={<DefaultLayout>
                        <Top />
                    </DefaultLayout>} />
                    <Route path="/users"
                    element={<HeaderOnly>
                        <User />
                    </HeaderOnly>} />
                </Routes>
        </BrowserRouter>
    );
};

export default Router;