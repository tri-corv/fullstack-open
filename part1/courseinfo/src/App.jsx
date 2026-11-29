const Header = (props) => {
  console.log(props)
  return (
    <>
      <h1>Course: {props.courseName}</h1>
    </>
  )
}

const Content = (props) => {
  console.log(props)
  return (
    <>
      <p>Part 1: {props.part1}. Includes {props.exercises1} exercises.</p>
      <p>Part 2: {props.part2}. Includes {props.exercises2} exercises.</p>
      <p>Part 3: {props.part3}. Includes {props.exercises3} exercises.</p>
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
  const course = 'Half Stack application development'
  const part1 = 'Fundamentals of React'
  const exercises1 = 10
  const part2 = 'Using props to pass data'
  const exercises2 = 7
  const part3 = 'State of a component'
  const exercises3 = 14

  return (
    
    <div>
      <Header courseName = {course}/>
      
      <Content
        part1={part1} exercises1={exercises1}
        part2={part2} exercises2={exercises2}
        part3={part3} exercises3={exercises3}
      />

      <Total total= {exercises1 + exercises2 + exercises3} />
     
    </div>
  )
}

export default App