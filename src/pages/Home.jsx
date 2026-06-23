import CinematicBG from '../components/CinematicBG'
import Hero3D from '../components/Hero3D'
import Services3D from '../components/Services3D'
import Products3D from '../components/Products3D'
import ScrollScene from '../components/ScrollScene'

export default function Home() {
  return (
    <div>
      <CinematicBG />
      <Hero3D />
      <ScrollScene>
        <Services3D />
      </ScrollScene>
      <ScrollScene intensity={1.1}>
        <Products3D />
      </ScrollScene>
    </div>
  )
}
