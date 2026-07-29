from abc import ABC, abstractmethod

class FormaPagamento(ABC):

    @abstractmethod
    def pagar(self, valor):
        pass