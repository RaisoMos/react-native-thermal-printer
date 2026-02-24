package com.rnthermalprinter

import com.facebook.react.ReactPackage
import com.facebook.react.bridge.NativeModule
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.uimanager.ViewManager

/**
 * ReactPackage implementation to allow React Native autolinking to discover and register the
 * printer module.
 */
class RNThermalPrinterPackage : ReactPackage {

        /** Return a list of native modules to be registered. */
        override fun createNativeModules(
                reactContext: ReactApplicationContext
        ): List<NativeModule> =
                listOf(
                        RNThermalPrinterModule(reactContext),
                        BluetoothStateManagerModule(reactContext)
                )

        /** No view managers are provided by this library. */
        override fun createViewManagers(
                reactContext: ReactApplicationContext
        ): List<ViewManager<*, *>> = emptyList()
}
