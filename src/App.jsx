import { CORE_CONCEPTS, EXAMPLES } from "./data.js";
import config from "./assets/state-mgmt.png";
import CoreConcepts from "./components/CoreConcept";
import TabButton from "./components/TabBotton";
import StyledStom from "./assets/react-core-concepts.png";
import { useState } from "react";
const description = ["Fundamental", "Core", "Crucial"];

function App() {
  const [selectedTopic, setSelectedTopic] = useState();

  function handleSelect(selectedButton) {
    // selectedButton => 'components', 'jsx', 'props', 'state'
    setSelectedTopic(selectedButton);
    // console.log(selectedTopic);
  }

  function getRandom(max) {
    return Math.floor(Math.random() * max);
  }

  return (
    <div>
      <header>
        <img src={StyledStom} alt="Stylized atom" />
        <h1>React Essentials</h1>
        <p>
          {description[getRandom(description.length)]} React concepts you will
          need for almost any app you are going to build!
        </p>
      </header>
      <main>
        <section id="core-concepts">
          <h2>Core Concepts</h2>
          <ul>
            <CoreConcepts
              title={CORE_CONCEPTS[0].title}
              img={CORE_CONCEPTS[0].img} //this is how you pass props type 2
              description={CORE_CONCEPTS[0].description}
            />
            <CoreConcepts
              {...CORE_CONCEPTS[1]} //this is spread operator which is used to extract all the key value pairs from an object and pass them as props
            />
            <CoreConcepts
              title={CORE_CONCEPTS[2].title}
              img={CORE_CONCEPTS[2].img}
              description={CORE_CONCEPTS[2].description}
            />
            <CoreConcepts
              title="States"
              img={config}
              description="React-managed data which, when changed, causes the component to re-render & the UI to update." //this is how you pass props type 1
            />
          </ul>
        </section>
        <h2>Time to get started!</h2>
        <section id="examples">
          <h2>Examples</h2>
          <menu>
            <TabButton onSelect={() => handleSelect("components")}>
              Components
            </TabButton>
            <TabButton onSelect={() => handleSelect("jsx")}>JSX</TabButton>
            <TabButton onSelect={() => handleSelect("props")}>Props</TabButton>
            <TabButton onSelect={() => handleSelect("state")}>State</TabButton>
          </menu>
          {/* {selectedTopic} */}
          {!selectedTopic ? (
            <p>Please select a topic</p>
          ) : (
            <div id="tab-content">
              <h3>{EXAMPLES[selectedTopic].title}</h3>
              <p>{EXAMPLES[selectedTopic].description}</p>
              <pre>
                <code>{EXAMPLES[selectedTopic].code}</code>
              </pre>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
