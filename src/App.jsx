import { BrowserRouter, Routes, Route } from "react-router-dom"
import PublicLayout from "./components/layout/PublicLayout"
import Home from "./pages/Home"
import Vehicles from "./pages/Vehicles"
import Evolution from "./pages/Evolution"
import Brands from "./pages/Brands"
import News from "./pages/News"
import Placeholder from "./pages/Placeholder"
import BrandDetail from "./pages/BrandDetail"

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/vehicles" element={<Vehicles />} />
          <Route path="/vehicles/:slug" element={<Placeholder title="Vehicle Detail" />} />
          <Route path="/evolution" element={<Evolution />} />
          <Route path="/brands" element={<Brands />} />
          <Route path="/brands/:slug" element={<BrandDetail />} />
          <Route path="/news" element={<News />} />
          <Route path="/news/:slug" element={<Placeholder title="Article" />} />
          <Route path="/videos" element={<Placeholder title="Waveline Media" />} />
          <Route path="/for-sale" element={<Placeholder title="Vehicles For Sale" />} />
          <Route path="/dealers" element={<Placeholder title="Dealers" />} />
          <Route path="/garage" element={<Placeholder title="Waveline Garage" />} />
          <Route path="/kenya" element={<Placeholder title="Waveline Kenya" />} />
          <Route path="/creative" element={<Placeholder title="Waveline Creative" />} />
          <Route path="/partner-with-us" element={<Placeholder title="Partner With Us" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
