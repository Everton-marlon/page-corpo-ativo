'use client';

import type {
  BookingRequest,
  ContactRequest,
  Modality
} from '@espaco/contracts';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { postJson } from '@/lib/api';

function getInput(form: HTMLFormElement, name: string): HTMLInputElement {
  const control = form.elements.namedItem(name);
  if (!(control instanceof HTMLInputElement)) {
    throw new Error(`Campo inválido: ${name}`);
  }
  return control;
}

function getSelect(form: HTMLFormElement, name: string): HTMLSelectElement {
  const control = form.elements.namedItem(name);
  if (!(control instanceof HTMLSelectElement)) {
    throw new Error(`Campo inválido: ${name}`);
  }
  return control;
}

function isModality(value: string): value is Modality {
  return value === 'Natação Infantil' || value === 'Hidroginástica';
}

function isPeriod(value: string): value is 'Manhã' | 'Tarde' {
  return value === 'Manhã' || value === 'Tarde';
}

function createBubbles() {
  const container = document.querySelector('#hero-bubbles');
  if (!container) return;

  const fragment = document.createDocumentFragment();
  for (let index = 0; index < 18; index += 1) {
    const bubble = document.createElement('span');
    const size = Math.random() * 28 + 10;
    bubble.className = 'bubble';
    bubble.style.width = `${size}px`;
    bubble.style.height = `${size}px`;
    bubble.style.left = `${Math.random() * 100}%`;
    bubble.style.animationDuration = `${Math.random() * 7 + 6}s`;
    bubble.style.animationDelay = `${Math.random() * 6}s`;
    fragment.appendChild(bubble);
  }
  container.appendChild(fragment);
}

export function SiteInteractions() {
  const router = useRouter();

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    createBubbles();

    const menuButton = document.querySelector<HTMLButtonElement>(
      '#mobile-menu-btn'
    );
    const menu = document.querySelector<HTMLElement>('#mobile-menu');
    const iconOpen = document.querySelector<HTMLElement>('#icon-open');
    const iconClose = document.querySelector<HTMLElement>('#icon-close');

    if (menuButton && menu && iconOpen && iconClose) {
      const setMenuOpen = (isOpen: boolean) => {
        menu.classList.toggle('hidden', !isOpen);
        iconOpen.classList.toggle('hidden', isOpen);
        iconClose.classList.toggle('hidden', !isOpen);
        menuButton.setAttribute('aria-expanded', String(isOpen));
      };

      menuButton.addEventListener(
        'click',
        () => setMenuOpen(menu.classList.contains('hidden')),
        { signal }
      );
      document.querySelectorAll('.mobile-link').forEach((link) => {
        link.addEventListener('click', () => setMenuOpen(false), { signal });
      });
      document
        .querySelectorAll('[data-close-mobile-menu]')
        .forEach((button) => {
          button.addEventListener('click', () => setMenuOpen(false), {
            signal
          });
        });
    }

    const revealElements = document.querySelectorAll<HTMLElement>('.reveal');
    let revealObserver: IntersectionObserver | undefined;
    if ('IntersectionObserver' in window) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
              revealObserver?.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      revealElements.forEach((element) => revealObserver?.observe(element));
    } else {
      revealElements.forEach((element) => element.classList.add('visible'));
    }

    const modal = document.querySelector<HTMLElement>('#booking-modal');
    const modalitySelect =
      document.querySelector<HTMLSelectElement>('#modal-modality');
    const formContainer =
      document.querySelector<HTMLElement>('#modal-form-container');
    const successContainer =
      document.querySelector<HTMLElement>('#modal-success-container');
    const bookingForm =
      document.querySelector<HTMLFormElement>('#modal-booking-form');
    const successText =
      document.querySelector<HTMLElement>('#modal-success-text');

    if (
      modal &&
      modalitySelect &&
      formContainer &&
      successContainer &&
      bookingForm &&
      successText
    ) {
      const setModalOpen = (isOpen: boolean) => {
        modal.classList.toggle('hidden', !isOpen);
        modal.classList.toggle('flex', isOpen);
        modal.setAttribute('aria-hidden', String(!isOpen));
        document.body.style.overflow = isOpen ? 'hidden' : '';
      };

      const openModal = (modality: string) => {
        if (isModality(modality)) modalitySelect.value = modality;
        formContainer.classList.remove('hidden');
        successContainer.classList.add('hidden');
        setModalOpen(true);
      };

      const closeModal = () => setModalOpen(false);

      document.querySelectorAll('[data-booking-modal]').forEach((button) => {
        button.addEventListener(
          'click',
          () => openModal(button.getAttribute('data-booking-modal') ?? ''),
          { signal }
        );
      });
      document
        .querySelectorAll('[data-close-booking-modal]')
        .forEach((button) => {
          button.addEventListener('click', closeModal, { signal });
        });
      modal.addEventListener(
        'click',
        (event) => {
          if (event.target === modal) closeModal();
        },
        { signal }
      );
      document.addEventListener(
        'keydown',
        (event) => {
          if (event.key === 'Escape') closeModal();
        },
        { signal }
      );

      bookingForm.addEventListener(
        'submit',
        (event) => {
          event.preventDefault();
          void (async () => {
            try {
              const name = getInput(bookingForm, 'name').value.trim();
              const phone = getInput(bookingForm, 'phone').value.trim();
              const modality = getSelect(
                bookingForm,
                'modality'
              ).value;
              const periodControl =
                document.querySelector<HTMLInputElement>(
                  'input[name="periodo"]:checked'
                );
              if (
                !isModality(modality) ||
                !periodControl ||
                !isPeriod(periodControl.value)
              ) {
                throw new Error('Preencha todos os campos do agendamento.');
              }

              const payload: BookingRequest = {
                name,
                phone,
                modality,
                period: periodControl.value
              };
              const response = await postJson('booking', payload);
              successText.textContent = response.message;
              formContainer.classList.add('hidden');
              successContainer.classList.remove('hidden');
              bookingForm.reset();
            } catch (error) {
              successText.textContent =
                error instanceof Error
                  ? error.message
                  : 'Não foi possível enviar o agendamento.';
              formContainer.classList.add('hidden');
              successContainer.classList.remove('hidden');
            }
          })();
        },
        { signal }
      );
    }

    const quickForm =
      document.querySelector<HTMLFormElement>('#quick-contact-form');
    const quickFeedback =
      document.querySelector<HTMLElement>('#quick-form-feedback');
    if (quickForm && quickFeedback) {
      quickForm.addEventListener(
        'submit',
        (event) => {
          event.preventDefault();
          void (async () => {
            try {
              const modality = getSelect(quickForm, 'modality').value;
              if (!isModality(modality)) {
                throw new Error('Selecione uma modalidade válida.');
              }
              const payload: ContactRequest = {
                name: getInput(quickForm, 'name').value.trim(),
                phone: getInput(quickForm, 'phone').value.trim(),
                modality
              };
              const response = await postJson('contact', payload);
              quickFeedback.textContent = response.message;
              quickFeedback.classList.remove(
                'hidden',
                'text-red-700',
                'bg-red-50'
              );
              quickFeedback.classList.add('text-brand-green', 'bg-emerald-50');
              quickForm.reset();
            } catch (error) {
              quickFeedback.textContent =
                error instanceof Error
                  ? error.message
                  : 'Não foi possível enviar seu contato.';
              quickFeedback.classList.remove(
                'hidden',
                'text-brand-green',
                'bg-emerald-50'
              );
              quickFeedback.classList.add('text-red-700', 'bg-red-50');
            }
          })();
        },
        { signal }
      );
    }

    const loginModal =
      document.querySelector<HTMLElement>('#login-modal');
    const loginForm =
      document.querySelector<HTMLFormElement>('#login-form');
    if (loginModal && loginForm) {
      const setLoginModalOpen = (isOpen: boolean) => {
        loginModal.classList.toggle('hidden', !isOpen);
        loginModal.classList.toggle('flex', isOpen);
        loginModal.setAttribute('aria-hidden', String(!isOpen));
        document.body.style.overflow = isOpen ? 'hidden' : '';
      };

      const closeLoginModal = () => setLoginModalOpen(false);

      document.querySelectorAll('[data-login-modal]').forEach((button) => {
        button.addEventListener(
          'click',
          () => setLoginModalOpen(true),
          { signal }
        );
      });
      document
        .querySelectorAll('[data-close-login-modal]')
        .forEach((button) => {
          button.addEventListener('click', closeLoginModal, { signal });
        });
      loginModal.addEventListener(
        'click',
        (event) => {
          if (event.target === loginModal) closeLoginModal();
        },
        { signal }
      );
      document.addEventListener(
        'keydown',
        (event) => {
          if (event.key === 'Escape') closeLoginModal();
        },
        { signal }
      );
      loginForm.addEventListener(
        'submit',
        (event) => {
          event.preventDefault();
          const formData = new FormData(loginForm);
          const user = String(formData.get('user') ?? '').trim();
          const password = String(formData.get('password') ?? '');
          const loginError =
            loginForm.querySelector<HTMLElement>('#login-error');

          if (user === 'aluno' && password === '123456') {
            router.push('/portal-do-aluno');
            return;
          }

          if (loginError) {
            loginError.textContent = 'Usuário ou senha incorretos.';
            loginError.classList.remove('hidden');
          }
        },
        { signal }
      );
      document
        .querySelectorAll('[data-create-account]')
        .forEach((link) => {
          link.addEventListener(
            'click',
            (event) => event.preventDefault(),
            { signal }
          );
        });
    }

    return () => {
      controller.abort();
      revealObserver?.disconnect();
      document.body.style.overflow = '';
    };
  }, [router]);

  return null;
}
