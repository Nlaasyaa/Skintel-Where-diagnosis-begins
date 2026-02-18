const tf = require("@tensorflow/tfjs-node");
const fs = require("fs");

const { skins } = require("../utils/skins");

let model = null;

const loadModel = async () => {
  
  // Example in index.js
  try {
    model = await tf.loadLayersModel('file://./ml-model/model.json');
    console.log('Model successfully loaded for Node.js backend.'); // <<< This message is missing
  } catch (e) {
    console.error('Failed to load TFJS model:', e);
  }
};


const predictFromModel = async (imagePath) => {
  const image = fs.readFileSync(imagePath);
  let tensor = tf.node.decodeImage(image, 3);

  const resizedImage = tensor.resizeNearestNeighbor([300, 300]);
  const batchedImage = resizedImage.expandDims(0);
  const input = batchedImage.toFloat().div(tf.scalar(255));

  let predictions = await model.predict(input).data();
  predictions = Array.from(predictions);

  const max = Math.max(...predictions);
  const index = predictions.indexOf(max);

  console.log(`Predicted skin type: ${skins[index]} with probability ${max}`);
  console.log('Full predictions:', index);

  return { ...skins[index], probability: max };
};

module.exports = { loadModel, predictFromModel };