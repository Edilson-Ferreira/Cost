import styles from './Project.module.css'
import { useParams } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Loading from '../layout/Loading'
import Container from '../layout/Container'

function Project(){
 const {id} = useParams()
 const [project, setProject] = useState([])
 const [showProjectForm, setShowProjectForm] = useState(false)

  useEffect(() => {
    setTimeout(() => {
      fetch(`http://localhost:5000/projects/${id}`, {
      method: 'GET',
      Headers:{
        'Content-type': 'application/json',
       },
      }).then(resp => resp.json())
      .then((data) => {
        setProject(data)
      })
      .catch(err => console.log)
    }, 300)
  }, [id])

  function toggleProjectForm(){

  }

 return<> {project.name ? 
    <div>
      <Container customClass="column">
        <div>
          <h1>projeto: {project.name}</h1>
          <button onClick={toggleProjectForm}>Editar projeto</button>
        </div>
      </Container>
    </div>
  : <Loading />}</>
}
export default Project