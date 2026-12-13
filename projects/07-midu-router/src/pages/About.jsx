import { Link } from '../Link.jsx'

const i18n = {
  es: {
    title: 'Sobre nosotros',
    description: '¡Hola! Me llamo Migel Ángel y estoy creando un React Router.',
    button: 'Ir a la Home'
  },
  en: {
    title: 'About us',
    description: 'Hi! My name is Migel',
    button: 'Go to Home'
  }
}


const useI18n = (lang) => {
  return i18n[lang] || i18n.en
}


export default function AboutPage({ routeParams }) {
  const i18n = useI18n(routeParams.lang ?? 'es')

  return (
    <>
      <h1>{i18n.title}</h1>
      <p>{i18n.description}</p>
      <Link to='/'>{i18n.button}</Link>
    </>
  )
}