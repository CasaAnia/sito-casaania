import RoomPageMobile, {type RoomMobileProps} from './RoomPageMobile'
import Image from 'next/image'
import './ambra/ambra.css'

export default function RoomPage(props: RoomMobileProps) {
  return (
    <div className="ambraPage">
      <RoomPageMobile {...props}
        serviceIcons={icons}
        related={<section className="others hidden md:block">
          <h2>Le altre camere</h2>
          <div>{alternatives.filter(([label]) => label !== props.name).map(([name,slug,file,price])=>(
            <a key={slug} href={'/camere/'+slug}>
              <Image src={'/camere/ritocchi-20261215/'+slug+'/'+file} width={640} height={480} sizes="30vw" alt={name}/>
              <span>{name} ↗</span><small>da {price} € / notte</small>
            </a>
          ))}</div>
        </section>}
      />
    </div>
  )
}

const alternatives = [
  ['Ambra','ambra','camera-ambra-matrimoniale-finestra.jpg',80],
  ['Allegra','allegra','camera-allegra-matrimoniale-tavolino.jpg',80],
  ['Lena','lena','camera-lena-tripla-balcone.jpg',80],
  ['Amelia','singola','camera-amelia-singola-scrittoio.jpg',70],
] as const
const icons = [
  'M12 2v20M3 7l18 10M3 17L21 7M9 4l3 3 3-3M9 20l3-3 3 3',
  'M2 8Q12 0 22 8M5 12q7-6 14 0M8 16q4-4 8 0M12 20h.1',
  'M2 4h20v14H2zM8 21h8M12 18v3',
  'M5 2h14v20H5zM5 10h14M8 6v1M8 13v3',
  'M3 6l14-3v11L3 11zM8 12l2 9h4l-2-8M20 6h2M20 10h2',
  'M4 20V6a3 3 0 0 1 6 0v14zM7 3h10q3 0 3 3v10H10M10 13h10',
  'M5 21V10q0-3 3-3h8q3 0 3 3v11zM12 7V3M8 3h9l2 2M5 12h14M5 17h14',
  'M3 12a9 9 0 1 0 3-7L3 8M3 3v5h5M12 7v5l4 2',
]
