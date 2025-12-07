import Label from "../components/ay-label/Label.vue"; // path benar
import '../assets/main.css';


const components = {
  Label,
  // Button,
  // Input,
};
export default {
  install(app) {
    Object.keys(components).forEach((key) => {
      const component = components[key];
      app.component(component.name, component);
    });

    // Optional global plugin function
    app.config.globalProperties.$ayComponent = () => {
      console.log("AY Component plugin active");
    };
  },
};
