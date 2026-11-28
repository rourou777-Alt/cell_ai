# Cell AI

Cell AI contains two independent Rust applications:

- The root crate is a Bevy cell simulation with a bounded TCP/JSON-lines
  interface.
- `forge/` is a separate Ollama-powered generator for original Bevy games.

Generated games are outputs, not inputs to Forge. They are not stored as
templates in this repository; neither application requires a generated game to
build.

## Repository layout

```text
assets/                 Simulation configuration
src/                    Cell simulation
  cell/                 Cell components, behavior, memory, reproduction
  core/                 Tick timing and deterministic random generator
  mission/              Mission goal and fitness
  net/                  TCP server, protocol, client dispatcher
  render/               Bevy visualization
  world/                Grid, resources, pheromones
python/                 Standard-library TCP client and analysis helpers
forge/                  Standalone game generator crate
```

The root `Cargo.toml` and `forge/Cargo.toml` intentionally remain separate.
Run Forge with `--manifest-path forge\Cargo.toml`; a generated Bevy project is
written to `template_bevy` by default.

## Build and run the simulation

From the repository root:

```powershell
cargo check
cargo test
cargo run -- --headless
```

The default configuration listens only on `127.0.0.1:7878`. Use
`--config <path>` to select another RON configuration. Remote listening is
disabled by default because the TCP protocol does not authenticate clients.

The optional Python client can drive the simulation with:

```powershell
python python\client.py
```

## Generate a game with Forge

Start the local Ollama service in a separate terminal:

```powershell
ollama serve
```

Then run Forge from the repository root:

```powershell
cargo run --manifest-path forge\Cargo.toml -- "Jeu de plateforme original : sauter par-dessus des obstacles et atteindre l'arrivée"
```

Forge generates the requested gameplay rather than using a previously
generated game as a template. It uses online media and documentation according
to its configured validation rules. The first Bevy build can take significantly
longer than later builds because dependencies must be compiled.

## Validation

```powershell
cargo fmt --manifest-path forge\Cargo.toml -- --check
cargo check --manifest-path forge\Cargo.toml --tests
cargo clippy --manifest-path forge\Cargo.toml --all-targets -- -D warnings
cargo test --manifest-path forge\Cargo.toml
```

On Windows, Rust's MSVC target also needs Visual Studio Build Tools with the
Desktop development with C++ workload and a Windows SDK; without `link.exe`,
`cargo test` and executable builds cannot link.
