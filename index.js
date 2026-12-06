                    session.answer = game.chooseAnswer(Math.random);
                    this.render(session, session.answer, ' ', false);
                    return jibo.embodied.speech.speak(session.answer, {}).then(() => {
                        if (this.session !== session || session.phase !== 'answer') return;
                        session.timer = setTimeout(() => this.offerReplay(session), ANSWER_DELAY);
                    });