import './App.css'
import { Box } from '@mui/material'
import Nav from './components/Nav'
import { hero, navLinks, project, work, extension, customize, plans, plan, everywhere, percent, favorite, client, tryUs, footerSeed, footerTandC, todayTry } from './data'
import { commonStyleProperties } from './styles'
import StaggeredWrapper from './StaggeredWrapper'
import Hero from './components/Hero'
import ImagedHero from './components/ImagedHero'
import YourWork from './components/YourWork'
import workTogether from '../src/assets/Work Together Image.png'
import apps from '../src/assets/Apps.png'
import element from '../src/assets/Element.png'
import ChoosePlanSection from './components/ChoosePlanSection'
import Sponsor from './components/Sponsors'
import ClientTestimonial from './components/ClientTestimonial'
import TryToday from './components/TryToday'
import Footer from './components/Footer'


function App() {

  return (
    <>
      <Box component="div" sx={{
        display: "flex",
        flexDirection: "column",
        maxWidth: "100vw",
        marginX: "auto",
        minHeight: "100vh"
      }}>
        <StaggeredWrapper component={<Nav data={navLinks} style={commonStyleProperties} />} />
        <StaggeredWrapper component={<Hero data={hero} style={commonStyleProperties} hasBackground={true} />} delay={200} />
        <StaggeredWrapper component={<Hero data={project} style={commonStyleProperties} />} delay={300} />
        <StaggeredWrapper component={<ImagedHero data={work} style={commonStyleProperties} image={workTogether} />} delay={400} />
        <StaggeredWrapper component={<Hero data={extension} style={commonStyleProperties} hasBackground={true} />} delay={500} />
        <StaggeredWrapper component={<Hero data={customize} style={commonStyleProperties} reverse />} delay={600} />
        <StaggeredWrapper component={<ChoosePlanSection titleData={plan} purchasePlans={plans} style={commonStyleProperties} />} delay={700} />
        <StaggeredWrapper component={<YourWork data={everywhere} style={commonStyleProperties} />} delay={800} />
        <StaggeredWrapper component={<ImagedHero data={percent} style={commonStyleProperties} image={element} reverse imageBigger/>} delay={900} />
        <StaggeredWrapper component={<Sponsor/>} delay={1000} />
        <StaggeredWrapper component={<ImagedHero data={favorite} style={commonStyleProperties} image={apps} hasBackground={true} />} delay={1100} />
        <StaggeredWrapper component={<ClientTestimonial data={client}/>} delay={1200}/>
        <StaggeredWrapper component={<TryToday data={tryUs} style={commonStyleProperties}/>} delay={1300}/>
        <StaggeredWrapper component={<Footer style={commonStyleProperties} navigables={footerSeed} extras={footerTandC} marketing={todayTry}/>} delay={1400}/>
      </Box>
    </>
  )
}

export default App

