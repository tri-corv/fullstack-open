const Header = (props) => {
  console.log(props)
  return (
    <>
      <h1>Course: {props.courseName}</h1>
    </>
  )
}

const Part = (props) => {
  console.log(props)
  return (
    <>
      <p> 
        - {props.part.name}. Includes {props.part.exercises} exercises.
      </p>
    </>
  )
}

const Content = (props) => {
  console.log(props)
  return (
    <>
      <Part part={props.part1} />
      <Part part={props.part2} />
      <Part part={props.part3} />
    </>
  )
}

const Total = (props) => {
  console.log(props)
  return (
    <>
      <p>Total: {props.total}</p>
    </>
  )
}

const App = () => {
  const courseName = 'Half Stack application development'

  const part1 = {
    name: 'Fundamentals of React',
    exercises: 10
  }
  const part2 = {
    name: 'Using props to pass data',
    exercises: 7
  }
  const part3 = {
    name: 'State of a component',
    exercises: 14
  }

  return (
    
    <div>
      <Header courseName = {courseName}/>
      
      <Content
        part1={part1} part2={part2} part3={part3}
      />

      <Total total= {part1.exercises + part2.exercises + part3.exercises} />
     
    </div>
  )
}

export default App