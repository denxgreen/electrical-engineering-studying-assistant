import type { Course, Topic } from './types'

// In-memory "database". Replaced by API calls once the backend is connected.
const courses: Course[] = [
  {
    id: 'embedded-systems',
    title: 'Embedded Systems',
    topics: [
      {
        id: 'pwm',
        courseId: 'embedded-systems',
        title: 'Pulse Width Modulation',
        subheading: 'Controlling analog-like behavior with digital pins',
        blocks: [
          {
            type: 'text',
            text: 'PWM switches a digital signal between ON and OFF at a fixed frequency. By varying the fraction of time the signal spends in the ON state within each period, you can effectively simulate any intermediate voltage level between fully on and fully off.',
          },
          { type: 'formula', text: 'duty cycle (%) = t_on / (t_on + t_off) × 100' },
          { type: 'formula', text: 'V_avg = duty cycle × V_supply' },
          {
            type: 'list',
            items: [
              'High efficiency: transistors are either fully ON (low resistance, minimal loss) or fully OFF (no current), so far less energy is lost as heat than with a linear regulator.',
              'Digital compatibility: microcontrollers such as Arduino, ESP32 or STM32 can drive analog-like loads without a digital-to-analog converter.',
            ],
          },
        ],
      },
      {
        id: 'adc',
        courseId: 'embedded-systems',
        title: 'Analog-to-Digital Conversion',
        subheading: 'Turning voltages into numbers',
        blocks: [
          {
            type: 'text',
            text: 'An ADC samples an analog voltage and maps it to an integer. The resolution (in bits) sets how many distinct levels it can represent.',
          },
          { type: 'formula', text: 'code = round(V_in / V_ref × (2^N − 1))' },
        ],
      },
      {
        id: 'uart',
        courseId: 'embedded-systems',
        title: 'UART Communication',
        subheading: 'Asynchronous serial between two devices',
        blocks: [
          {
            type: 'text',
            text: 'UART sends bytes one bit at a time without a shared clock. Both sides must agree on the baud rate, data bits, parity and stop bits.',
          },
        ],
      },
    ],
  },
  {
    id: 'electronics-lab',
    title: 'Electronics Lab',
    topics: [
      {
        id: 'ohms-law',
        courseId: 'electronics-lab',
        title: "Ohm's Law",
        subheading: 'Voltage, current and resistance',
        blocks: [
          {
            type: 'text',
            text: 'The current through a conductor is proportional to the voltage across it, with resistance as the constant of proportionality.',
          },
          { type: 'formula', text: 'V = I × R' },
        ],
      },
      {
        id: 'rc-circuits',
        courseId: 'electronics-lab',
        title: 'RC Circuits',
        subheading: 'Charging and discharging a capacitor',
        blocks: [
          {
            type: 'text',
            text: 'The time constant of an RC circuit is the time it takes the capacitor to charge to about 63% of the supply voltage.',
          },
          { type: 'formula', text: 'τ = R × C' },
        ],
      },
    ],
  },
]

export function getCourses(): Course[] {
  return courses
}

export function findTopic(courseId: string | undefined, topicId: string | undefined): Topic | undefined {
  return courses
    .find((course) => course.id === courseId)
    ?.topics.find((topic) => topic.id === topicId)
}
