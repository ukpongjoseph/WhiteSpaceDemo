import './App.css'
import { Box } from '@mui/material'
import Nav from './components/Nav'
import { hero, navLinks, project } from './data'
import { commonStyleProperties } from './styles'
import StaggeredWrapper from './StaggeredWrapper'
import Hero from './components/Hero'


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
      </Box>
    </>
  )
}

export default App
