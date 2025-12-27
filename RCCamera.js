import {
	Camera
} from 'three';

class RCCamera extends Camera {

	/**
	 * Constructs a new RCCamera.
	 *
	 * @param {Array<number>} elements - A column-major list of matrix values.
	 */
	constructor(elements) {
		super();
		this.isPerspectiveCamera = true;
		this.type = 'RCCamera';
		this.projectionMatrix.elements = elements;
		this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
	}

	/**
	 * Updates the camera's projection matrix. Must be called after any change of
	 * camera properties.
	 */
	updateProjectionMatrix() {
	}

}

export { RCCamera };
