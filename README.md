# HVAC Simulation

A simple interactive thermostat simulation built with HTML, CSS, and vanilla JavaScript. Change the System, Fan, and temperatures to see how the equipment responds.

## Run the project

Download the project and open `index.html` in a browser. Keep the files in the same folder. No installation, build step, or external libraries are needed.

## Project files

- `index.html` — temperature buttons, System and Fan controls, SVG icons, and feedback cards.
- `style.css` — layout, selected button styles, icon colors, and fan animation.
- `script.js` — input values, equipment logic, click events, and interface updates.
- `README.md` — project overview and instructions.

## Controls and rules

The initial settings are System **Cool**, Fan **Auto**, Room Temperature **30°C**, and Target Temperature **22°C**.

- **Room Temperature:** The + and − buttons simulate sensor readings for testing. They do not control a real room. Each click changes the reading by 1°C, from 0–40°C. The reading does not change automatically.
- **Target Temperature:** The desired temperature, adjustable by 1°C from 16–30°C. Temperature buttons disable at their limits.
- **System:** Cool runs when the room is warmer than the target. Heat runs when the room is colder. Otherwise, heating and cooling are Idle, including when System is Off.
- **Fan Low or High:** The fan runs at the selected speed, even when heating/cooling is Idle or System is Off.
- **Fan Auto:** When heating or cooling is active, a temperature difference of 10°C or more gives High speed; a smaller positive difference gives Low speed. Auto stops when the target is reached or passed in the selected mode, or when System is Off.

The **10°C threshold is a simplified rule for this model**, not necessarily how a real HVAC system works.

## Live feedback

Every control change immediately recalculates the equipment state and updates both cards:

- The left card shows **Cooling** with a blue snowflake, **Heating** with a warm-colored flame, or **Idle** with a gray power icon.
- The right card shows **Stopped**, **Running · Low**, or **Running · High**. The fan is light gray and still when stopped, rotates slowly at Low, and rotates faster at High.

For example, Cool + Auto with a room reading of 30°C and target of 22°C shows Cooling and Running · Low. At 32°C, the fan switches to High. At 22°C, the cards show Idle and Stopped.
