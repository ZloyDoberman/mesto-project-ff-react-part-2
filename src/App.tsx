import styles from "./App.module.css";
import { Header } from "./components/header/header";
import { PlaceList } from "./components/place-list/place-list";
import { Profile } from "./components/profile/profile";

function App() {
  return (
    <>
      <Header />
      <main className={styles.pageContent}>
        <Profile />
        <PlaceList />
      </main>
    </>
  );
}

export default App;
