import { Container } from "./components/Container";
import { NameCardList, users } from "./components/NameCardList";


function App() {
  return (
    <>
    <Container>
      <NameCardList array={users}/>
    </Container>
    </>
  );
}

export default App;
