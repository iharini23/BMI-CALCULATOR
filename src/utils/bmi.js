const getBmiType = (value) => {
  if (value < 18.5) return 'Underweight'
  if (value < 25) return 'Normal'
  return 'Overweight'
}

const getBmiMessage = (type) => {
  const messages = {
    Underweight: 'Take care and nourish your body - you are moving toward a healthier you.',
    Normal: 'Great job! Keep maintaining your healthy lifestyle.',
    Overweight: 'Small steps today can lead to big progress tomorrow - keep going!',
  }
  return messages[type] || ''
}

const computeBmi = (heightInput, weightInput) => {
  if (!heightInput || !weightInput) {
    return { message: '', value: null, type: '' }
  }

  const heightValue = Number.parseFloat(heightInput)
  const weightValue = Number.parseFloat(weightInput)

  if (!Number.isFinite(heightValue) || !Number.isFinite(weightValue) || heightValue <= 0) {
    return {
      message: 'Enter valid positive numbers for height and weight.',
      value: null,
      type: '',
    }
  }

  const heightMeters = heightValue / 100
  const bmiValue = weightValue / (heightMeters * heightMeters)
  const rounded = Number(bmiValue.toFixed(2))
  return { message: '', value: rounded, type: getBmiType(rounded) }
}

export { computeBmi, getBmiMessage }
