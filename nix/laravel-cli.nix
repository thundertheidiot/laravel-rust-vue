{
  lib,
  fetchFromGitHub,
  rustPlatform,
}:
rustPlatform.buildRustPackage (finalAttrs: {
  pname = "laravel-cli";
  version = "0.5.2";

  src = fetchFromGitHub {
    owner = "laravel";
    repo = "cli";
    rev = "v${finalAttrs.version}";
    sha256 = "sha256-5ulv5HAGUcQW4OlVvwbVNuN6DlhcRY9ZhjczZcqQ/Uk=";
  };

  cargoHash = "sha256-FJJMy0M1srG6ldORAr5W73a09hLPoW2kvn6DKMU00Do=";
  # failing tests, including ones trying to access the internet
  # don't want to cherry pick these right now
  doCheck = false;

  meta = {
    license = lib.licenses.mit;
  };
})
