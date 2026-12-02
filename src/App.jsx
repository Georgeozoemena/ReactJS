import './App.css'
import Button from './components/Button'
import Form from './components/Form'
import Greet from './components/Greeting'
import Modal from './components/Modal'
import Auth from './pages/Auth'
import Products from './Products'
import Profile from './userProfile'

function App() {
  const MacBookProducts = ["MacBook Air", "MacBook Pro", "MacBook Neo", "MacBook Ultra", "MacBook Max", "MacBook Mini", "MacBook Nano", "MacBook Micro", "MacBook Mega", "MacBook Giga", "MacBook Tera", "MacBook Peta", "MacBook Exa", "MacBook Zetta", "MacBook Yotta"]
  const Profiles = [
    {
      id: 1,
      img: "./photo1.jpg",
      name: "John Doe"
    },
    {
      id: 2,
      img: "./photo2.jpg",
      name: "Jane Doe"
    },
    {
      id: 3,
      img: "./photo3.jpg",
      name: "Jim Doe"
    }
  ]

  return (
    // <div className="p-4">
    //   <div className="profile-container">
    //     {Profiles.map((profile)=> (
    //       <Profile key={profile.id} img={profile.img} name={profile.name} />
    //     ))}
    //   </div>
      
    // <div className="product-container">
    //   {MacBookProducts.map((product)=> (
    //     <Products key={product.id} product={product} />
    //   ))}
    // </div>
    // <Button />
    // <Modal />
    // </div>
    <>
      <Greet />
      <Form />
    </>
  )
}

export default App

// Forms and form validation