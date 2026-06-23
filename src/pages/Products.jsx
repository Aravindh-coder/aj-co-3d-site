import CinematicBG from '../components/CinematicBG'
import Products3D from '../components/Products3D'

export default function Products() {
  return (
    <div>
      <CinematicBG />
      <div style={{ paddingTop: 80 }}>
        <Products3D />
      </div>
    </div>
  )
}
