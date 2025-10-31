import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [valueInput, setValueInput] = useState('');

  const converter = (hexColor) => {
    const a = parseInt(hexColor.substring(1,3), 16);
    const b = parseInt(hexColor.substring(3,5), 16);
    const c = parseInt(hexColor.substring(5,7), 16);

    return `rgb(${a},${b},${c})`;
  }


  const defaultBackground = '#9921ff';
  const defaultLabel = converter(defaultBackground);
  
  const [colorBackground, setColorBackground] = useState(defaultBackground);
  const [labelRGB, setLabelRGB] = useState(defaultLabel);

  useEffect(() => {
    const valid = /^#([0-9a-fA-F]){6}$/.test(valueInput);
    const lengthValue = valueInput.length;

    if (valid) {
      setColorBackground(valueInput);
      setLabelRGB(converter(valueInput));

    } else if (lengthValue >= 7) {
      setColorBackground('red');
      setLabelRGB('Ошибка!');
    } else if (colorBackground !== defaultBackground) {
      setColorBackground(defaultBackground);
      setLabelRGB(defaultLabel);
    }
  }, [valueInput]);


  useEffect(() => {document.body.style.backgroundColor = colorBackground}, [colorBackground]);

  return (
    <>
      <label className="container">
        <input type="text" className="input-field" id="colorInput" placeholder="Введите код цвета..." onChange={(e) => setValueInput(e.target.value)} />
        <span className="result" id="result">{labelRGB}</span>
      </label>
    </>
  )
}

export default App
