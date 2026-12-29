# Home HVAC Thermostat — Heating and Cooling Simulation

**TC5003 · Activity 04 · Individual class exercise**  
Teachers College, Columbia University

**[Try the thermostat in your browser](https://zheli1820.github.io/Home-HVAC-Thermostat/)**

**Why is the fan still spinning when the system is off?** In this simulation, turning off the heating and cooling leaves the fan under your control.

## Try it

Start with **Cool** and **Auto** selected. The room reads **30°C**, the target is **22°C**, and the fan is spinning slowly.

1. Press **+** twice under **Room Temperature**. At **32°C**, the fan speeds up while the blue snowflake stays on.
2. Set **System** to **Off**. The snowflake changes to a gray power icon and the fan stops.
3. Set **Fan** to **High**. The blades start spinning again while the other card still reads **Idle**.

## My contribution and AI assistance

I defined how the thermostat responds to changes in temperature and mode. I made the manual fan settings independent of heating and cooling. For **Auto**, I set a 10°C gap between room and target temperatures as the point where the fan switches to high speed.

I placed the controls above two status cards so you can compare what you selected with what’s running. For example, **Auto** stays selected while the fan icon spins faster and its label changes from **Running · Low** to **Running · High**.

I used AI primarily to help implement these rules and the interface in HTML, CSS, and JavaScript.

## How the simulation works

| Setting | Behavior |
| --- | --- |
| Cool | Cooling runs while the room is warmer than the target. |
| Heat | Heating runs while the room is colder than the target. |
| Off | Heating and cooling stay idle. |
| Fan · Auto | The fan stops when the system is idle. During heating or cooling, it runs on Low for a gap under 10°C and High for a gap of 10°C or more. |
| Fan · Low or High | The fan keeps the selected speed regardless of the system mode. |

Use **+** and **−** to change either temperature in 1°C steps. The room reading (0–40°C) simulates a sensor and stays fixed until you change it. The target ranges from 16°C to 30°C. Each button becomes inactive at its limit.

The 10°C threshold is a simplified rule for this exercise. The prototype does not connect to physical equipment.

<details>
<summary>Implementation and local setup</summary>

Download or clone the repository and open [index.html](index.html) in a browser. No installation or build step is required.

- [index.html](index.html) contains the controls, SVG icons, and status cards.
- [script.js](script.js) recalculates both equipment states on every input and updates the labels, icons, and selected buttons.
- [style.css](style.css) sets the icon colors and controls the fan animation. One rotation takes 2.4 seconds on Low and 0.65 seconds on High.

</details>
