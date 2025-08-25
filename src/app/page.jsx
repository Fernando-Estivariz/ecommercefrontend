import Banner from "../components/Banner"
import CategoriasDestacadas from "../components/CategoriasDestacadas"
import InicioPorCategoria from "../components/InicioPorCategoria"

export default function Home() {
  return (
    <div className="fade-in">
      <Banner />
      <CategoriasDestacadas />
      <InicioPorCategoria />
    </div>
  )
}