
import Addition from './Addition'
import Blog from './Blog'
import Child from './Child'
import EmployeDetails from './EmployeeDetails'
import EmployeeCardArray from './EmployeeCardArray'

function App() {

  const employee = {
    id:1,name:"deepak",salary:30000,department:"Dev"
  }

  const employeeArray = [
    {id:1,name:"deepak",salary:30000,department:"Dev"},
    {id:2,name:"sai",salary:25000,department:"Testing"},
    {id:3,name:"mahesh",salary:35000,department:"HR"},
    {id:4,name:"nithin",salary:40000,department:"Business"}
  ]

  const posts = [
    {title: "title1", body: "body1"},
    {title: "title2", body: "body2"},
    {title: "title3", body: "body3"},
    {title: "title4", body: "body4"}
  ]

  return (
    <>
      <Child name = "deepak" age = {22}/>
      <Addition num1 = {10} num2 = {20}/>
      <EmployeDetails emp = {employee}/>
      <EmployeeCardArray employeeArray = {employeeArray} />
      <Blog posts = {posts} />
    </>
  )
}

export default App