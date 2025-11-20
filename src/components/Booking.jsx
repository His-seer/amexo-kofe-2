import React, { useState } from 'react';

const Booking = () => {
    const [showModal, setShowModal] = useState(false);

    return (
        <section id="booking" className="section booking-section">
            <div className="container">
                <h2>Begin Your Journey</h2>
                <p>
                    Ready to experience Amexo Kofe? Contact us to book your stay.
                </p>
                <div style={{ marginTop: '2rem' }}>
                    <button onClick={() => setShowModal(true)} className="btn-primary">
                        Book Now
                    </button>
                </div>
                <div className="booking-contact-info">
                    <p>Email: info@amexokofe.com</p>
                </div>
            </div>

            {/* Booking Modal */}
            {showModal && (
                <div
                    className="booking-modal-overlay"
                    onClick={() => setShowModal(false)}
                >
                    <div
                        className="booking-modal-content"
                        onClick={e => e.stopPropagation()}
                    >
                        <button
                            onClick={() => setShowModal(false)}
                            className="booking-modal-close"
                        >
                            &times;
                        </button>

                        <h3 className="booking-modal-title">Contact Us</h3>
                        <p className="booking-modal-text">
                            The fastest way to reach us is via WhatsApp or Email.
                        </p>

                        <div className="booking-actions">
                            <a
                                href="https://wa.me/23345628432" // Placeholder number
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-primary btn-whatsapp"
                            >
                                Chat on WhatsApp
                            </a>
                            <a
                                href="mailto:info@amexokofe.com"
                                className="btn-primary btn-email"
                            >
                                Send Email
                            </a>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};

export default Booking;
