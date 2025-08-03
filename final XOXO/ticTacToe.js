angular.module('XOXOApp', [])
    .controller('XOXOCtrl', function($scope) {
        $scope.cells = Array(9).fill('');
        $scope.Nomjoueur1 = '';
        $scope.Nomjoueur2 = '';
        $scope.Joueuractuel = 'X';
        $scope.gagnant = null;
        $scope.Joueur1gagne = 0;
        $scope.Joueur2gagne = 0;

        $scope.jouerCoup = function(index) {
            if (!$scope.cells[index] && !$scope.gagnant) {
                $scope.cells[index] = $scope.Joueuractuel;
                $scope.verifiervictoire();

                if ($scope.gagnant) {
                    if ($scope.gagnant === 'X') {
                        $scope.Joueur1gagne++;
                    } else {
                        $scope.Joueur2gagne++;
                    }
                } else if ($scope.plateauremplie()) {
                    // Égalité
                }

                $scope.Joueuractuel = ($scope.Joueuractuel === 'X') ? 'O' : 'X';
            }
        };
        


        $scope.verifiervictoire = function() {
            var winningCombinations = [
                [0, 1, 2],
                [3, 4, 5],
                [6, 7, 8], // Rows
                [0, 3, 6],
                [1, 4, 7],
                [2, 5, 8], // Columns
                [0, 4, 8],
                [2, 4, 6] // Diagonals
            ];
            
            
            for (var i = 0; i < winningCombinations.length; i++) {
                var [a, b, c] = winningCombinations[i];
                if ($scope.cells[a] && $scope.cells[a] === $scope.cells[b] && $scope.cells[a] === $scope.cells[c]) {
                    $scope.gagnant = $scope.Joueuractuel;
                    break;
                }
            }
        };
        


        $scope.plateauremplie = function() {
            return $scope.cells.every(function(cell) {
                return cell !== '';
            });
        };
       


        $scope.nouvellePartie = function() {
            $scope.cells = Array(9).fill('');
            $scope.Joueuractuel = 'X';
            $scope.gagnant = null;
        };
        $scope.messagegagnant = function() {
            if ($scope.gagnant === 'X') {
                return $scope.Nomjoueur1 + " a gagné !";
            } else if ($scope.gagnant === 'O') {
                return $scope.Nomjoueur2 + " a gagné !";
            }
        };

    });