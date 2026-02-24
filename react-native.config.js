// React Native autolinking config
module.exports = {
  dependency: {
    platforms: {
      android: {
        // Auto-linking will handle this automatically
        // No need for packageInstance with TurboModule
      },
      ios: {
        // iOS uses auto-linking
      },
    },
  },
}
