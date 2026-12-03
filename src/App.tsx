import './App.css'
import { Box } from '@mui/material'
import Nav from './components/Nav'
import { hero, navLinks, project, work, extension, customize, plans, plan } from './data'
import { commonStyleProperties } from './styles'
import StaggeredWrapper from './StaggeredWrapper'
import Hero from './components/Hero'
import ImagedHero from './components/ImagedHero'
import workTogether from  '../src/assets/Work Together Image.png'
import ChoosePlanSection from './components/ChoosePlanSection'


function App() {

  return (
    <>
      <Box component="div" sx={{
        display : "flex",
        flexDirection : "column",
        maxWidth : "100vw",
        marginX : "auto",
        minHeight : "100vh"
      }}>
        <StaggeredWrapper component={<Nav data={navLinks} style={commonStyleProperties}/>}/>
        <StaggeredWrapper component={<Hero data={hero} style={commonStyleProperties} hasBackground={true}/>} delay={200}/>
        <StaggeredWrapper component={<Hero data={project} style={commonStyleProperties}/>} delay={300}/>
        <StaggeredWrapper component={<ImagedHero data={work} style={commonStyleProperties} image={workTogether}/>} delay={400}/>
        <StaggeredWrapper component={<Hero data={extension} style={commonStyleProperties} hasBackground={true}/>} delay={500}/>
        <StaggeredWrapper component={<Hero data={customize} style={commonStyleProperties}  reverse/>} delay={600}/>
        <StaggeredWrapper component={<ChoosePlanSection titleData={plan} purchasePlans={plans} style={commonStyleProperties}/>} delay={700}/>
      </Box>
    </>
  )
}

export default App

