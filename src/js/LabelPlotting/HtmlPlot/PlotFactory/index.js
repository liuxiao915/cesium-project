import PlotTypes from "../PlotTypes"
import Simple from '../Plots/Simple';
import Gradients from '../Plots/Gradients';

let PlotFactory = {

    createPlot(viewer, plotType, geoFeature) {

        switch (plotType) {
            case PlotTypes.SIMPLELABEL:
                return new Simple(viewer, geoFeature);
            case PlotTypes.GRADIENTSLABEL:
                return new Gradients(viewer, geoFeature);
        }
    }
}

export default PlotFactory;