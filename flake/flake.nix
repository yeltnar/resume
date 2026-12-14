{
  description = "Resume build and deployment commands with Chromium";

  inputs.nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";

  outputs = { self, nixpkgs }:
    let
      systems = [ "x86_64-linux" "aarch64-linux" ];
      forAllSystems = nixpkgs.lib.genAttrs systems;
    in
    {
      apps = forAllSystems (system:
        let
          pkgs = import nixpkgs { inherit system; };
          makeApp = command:
            let
              runner = pkgs.writeShellApplication {
                name = "resume-${command}";
                runtimeInputs = with pkgs; [
                  bash
                  coreutils
                  curl
                  git
                  nodejs_24
                  openssh
                  podman
                  chromium
                ];
                text = ''
                  # Run against the writable checkout, not the flake's store snapshot.
                  cd "$(git rev-parse --show-toplevel)"
                  export CHROMIUM_PATH="${pkgs.chromium}/bin/chromium"
                  export PUPPETEER_SKIP_DOWNLOAD=true
                  exec npm run ${command} -- "$@"
                '';
              };
            in
            {
              type = "app";
              program = "${runner}/bin/resume-${command}";
            };
        in
        {
          default = makeApp "deploy";
          deploy = makeApp "deploy";
          deploy_push = makeApp "deploy_push";
          build = makeApp "build";
          print = makeApp "print";
        });
    };
}
