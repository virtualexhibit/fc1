import { mount } from '@vue/test-utils'
import BMIComparison from '../components/BMIComparison.vue'

describe('BMIComparison.vue – 3 Point Tests', () => {
  let wrapper

  beforeEach(() => {
    wrapper = mount(BMIComparison)
  })

  // ============================================================
  // 1. handleResult()
  // ============================================================

  // NORMAL
  it('NORMAL: handleResult stores a valid BMI result', () => {
    const normal = { bmi: 22, status: 'Normal weight' }

    wrapper.vm.handleResult(normal)

    expect(wrapper.vm.comparisonResult).toEqual(normal)
    expect(wrapper.vm.comparisonResult).not.toBeNull()
    expect(wrapper.vm.comparisonResult).toBeDefined()
  })

  // BOUNDARY
  it('BOUNDARY: handleResult accepts extreme BMI values', () => {
    const boundary = { bmi: 0, status: 'Underweight' }

    wrapper.vm.handleResult(boundary)

    expect(wrapper.vm.comparisonResult).toEqual(boundary)
  })

  // ERROR
  it('ERROR: handleResult handles null safely', () => {
    wrapper.vm.handleResult(null)

    expect(wrapper.vm.comparisonResult).toBe(null)
    expect(wrapper.vm.comparisonResult).toBeFalsy()
  })


  // ============================================================
  // 2. handlePersonResult()
  // ============================================================

  // NORMAL
  it('NORMAL: handlePersonResult stores a valid person object', () => {
    const person = { name: 'Alex', height: 165, weight: 60 }

    wrapper.vm.handlePersonResult(person)

    expect(wrapper.vm.personDetails).toEqual(person)
  })

  // BOUNDARY
  it('BOUNDARY: handlePersonResult works with edge values', () => {
    const boundaryPerson = { name: '', height: 0, weight: 0 }

    wrapper.vm.handlePersonResult(boundaryPerson)

    expect(wrapper.vm.personDetails).toEqual(boundaryPerson)
  })

  // ERROR
  it('ERROR: handlePersonResult handles undefined safely', () => {
    wrapper.vm.handlePersonResult(undefined)

    expect(wrapper.vm.personDetails).toBeUndefined()
  })


  // ============================================================
  // 3. handleReset()
  // ============================================================

  // NORMAL
  it('NORMAL: handleReset sets bmiResultIsVisible correctly', () => {
    wrapper.vm.handleReset(true)

    expect(wrapper.vm.bmiResultIsVisible).toBe(true)
    expect(wrapper.vm.bmiResultIsVisible).toBeTruthy()
  })

  // BOUNDARY
  it('BOUNDARY: handleReset accepts false properly', () => {
    wrapper.vm.handleReset(false)

    expect(wrapper.vm.bmiResultIsVisible).toBe(false)
    expect(wrapper.vm.bmiResultIsVisible).toBeFalsy()
  })

  // ERROR
  it('ERROR: handleReset handles non-boolean inputs', () => {
    wrapper.vm.handleReset("hello")

    expect(wrapper.vm.bmiResultIsVisible).toBe("hello")
  })


  // ============================================================
  // 4. handleCloseButton()
  // ============================================================

  // NORMAL
  it('NORMAL: handleCloseButton toggles resetForm', () => {
    const before = wrapper.vm.resetForm

    wrapper.vm.handleCloseButton()

    expect(wrapper.vm.resetForm).toBe(!before)
  })

  // BOUNDARY
  it('BOUNDARY: handleCloseButton still toggles from true → false', () => {
    wrapper.vm.resetForm = true

    wrapper.vm.handleCloseButton()

    expect(wrapper.vm.resetForm).toBe(false)
  })

  // ERROR
  it('ERROR: handleCloseButton handles unexpected existing value', () => {
    wrapper.vm.resetForm = "notBoolean"

    wrapper.vm.handleCloseButton()

    expect(wrapper.vm.resetForm).toBeTruthy()
  })
})

// // tests/BMIComparison.spec.js
// import { mount } from '@vue/test-utils'
// import BMIComparison from '../components/BMIComparison.vue'

// /**
//  * Test group for BMIComparison.vue
//  */
// describe('BMIComparison.vue', () => {
//   let wrapper

//   /**
//    * Fresh component before each test
//    */
//   beforeEach(() => {
//     wrapper = mount(BMIComparison)
//   })

//   /**
//    * Test: handleResult() correctly updates comparisonResult
//    */
//   it('updates comparisonResult when handleResult is called', async () => {
//     const fakeResult = { bmi: 22, message: 'Normal weight' }

//     wrapper.vm.handleResult(fakeResult)

//     expect(wrapper.vm.comparisonResult).toBe(fakeResult)
//   })

//   /**
//    * Test: handlePersonResult() stores person details properly
//    */
//   it('updates personDetails when handlePersonResult is called', async () => {
//     const fakePerson = {
//       name: 'Alex',
//       height: 165,
//       weight: 60
//     }

//     wrapper.vm.handlePersonResult(fakePerson)

//     expect(wrapper.vm.personDetails).toBe(fakePerson)
//   })

//   /**
//    * Test: handleReset() toggles bmiResultIsVisible
//    */
//   it('sets bmiResultIsVisible based on handleReset argument', async () => {
//     wrapper.vm.handleReset(true)
//     expect(wrapper.vm.bmiResultIsVisible).toBe(true)

//     wrapper.vm.handleReset(false)
//     expect(wrapper.vm.bmiResultIsVisible).toBe(false)
//   })

//   /**
//    * Test: handleCloseButton toggles resetForm state
//    */
//   it('toggles resetForm value on handleCloseButton', async () => {
//     const before = wrapper.vm.resetForm

//     wrapper.vm.handleCloseButton()

//     expect(wrapper.vm.resetForm).toBe(!before)
//   })
// })
