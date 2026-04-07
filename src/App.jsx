import "./App.css";
import Exercise1 from "./exercises/Exercise1";
import Exercise2 from "./exercises/Exercise2";
import Exercise4 from "./exercises/Exercise4";
import Exercise7Tabs, { Tab } from "./exercises/Exercise7";
import { Exercise9Arrays, Exercise9Objects } from "./exercises/Exercise9";
import ProductList from "./ProductList";

/*function App() {
  return (
    <>
      <Exercise1 />
      <Exercise1 />

      <Exercise2 />

      <Exercise4 />

      <Exercise7Tabs
        tabs={[
          new Tab("Preview", <Preview />),
          new Tab("Code", "Syntax highlighted code"),
          new Tab("Blame", "Blame view"),
        ]}
      />

      <Exercise9Objects />
      <Exercise9Arrays />
    </>
  );
}*/

function App() {
  return <ProductList />;
}

function Preview() {
  return <div>Preview code</div>;
}

export default App;
