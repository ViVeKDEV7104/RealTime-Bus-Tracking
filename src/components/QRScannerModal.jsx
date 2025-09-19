import React from 'react';

function QRScannerModal({ closeModal }) {
    return (
        <div className="modal active">
            <div className="modal-content">
                <div className="modal-header">
                    <h3>QR Scanner</h3>
                    <button className="close-btn" onClick={closeModal}>&times;</button>
                </div>
                <div className="qr-scanner">
                    <div className="camera-frame">
                        <div className="scan-area"></div>
                        <p>Position QR code within the frame</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default QRScannerModal;