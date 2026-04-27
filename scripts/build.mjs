import * as esbuild from 'esbuild';

const isWatch = process.argv.includes('--watch');

const commonOptions = {
  bundle: true,
  format: 'cjs',
  target: 'es2020',
  logLevel: 'info',
  keepNames: true,
};

const clientConfig = {
  ...commonOptions,
  entryPoints: ['client/client.ts'],
  outfile: 'dist/client.js',
  platform: 'browser',
};

const serverConfig = {
  ...commonOptions,
  entryPoints: ['server/server.ts'],
  outfile: 'dist/server.js',
  platform: 'node',
};

async function build() {
  if (isWatch) {
    await Promise.all([
      esbuild.build({
        ...clientConfig,
        watch: {
          onRebuild(error) {
            if (error) console.error('Client rebuild failed:', error);
            else console.log('Client rebuilt');
          },
        },
      }),
      esbuild.build({
        ...serverConfig,
        watch: {
          onRebuild(error) {
            if (error) console.error('Server rebuild failed:', error);
            else console.log('Server rebuilt');
          },
        },
      }),
    ]);
    console.log('Watching for changes...');
  } else {
    await Promise.all([esbuild.build(clientConfig), esbuild.build(serverConfig)]);
    console.log('Build complete!');
  }
}

build().catch((err) => {
  console.error(err);
  process.exit(1);
});
