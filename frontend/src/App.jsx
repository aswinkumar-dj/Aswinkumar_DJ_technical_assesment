import "./App.css";
import Header from "./components/interface/Header";
import SubmitButton from "./components/interface/Submit";
import PipelineUI from "./components/interface/Ui";
import PipelineToolbar from "./components/tools/Toolbar";

function App() {
  return (
    <div>
      <div className="w-full mx-auto p-2 space-y-2 bg-gray-200">
        <div className="flex justify-between">
          <Header />
          <SubmitButton />
        </div>
        <PipelineToolbar />
        <PipelineUI />
      </div>
    </div>
  );
}

export default App;
