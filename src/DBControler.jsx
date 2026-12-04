import BlobData from "./ImageBlobData";

var DBControler = {
    idxedDB: window.indexedDB,

    createObjectStore: function() {
        var db;
        var request = this.idxedDB.open('DiaryDB', '2');

        if (!this.idxedDB) {
            window.alert('해당 브라우저에서는 indexedDB를 지원하지 않습니다.');
        } else {
            request.onerror = function(event) {
            }

            request.onsuccess = function(event) {
                db = request.result;
            }
        }

        request.onupgradeneeded = (e) => {
            console.log("테이블 만들기 시작");
            db = e.target.result;
            var objectStore = db.createObjectStore('post', {keyPath: 'id', autoIncrement : true});
            request.onerror = (e) => console.log('failed');
            request.onsuccess = (e) => {
              console.log("success");
              db = request.result;
            }
            var objectStore = db.createObjectStore('user', {keyPath: 'id', autoIncrement : true});
            request.onerror = (e) => console.log('failed');
            request.onsuccess = (e) => {
              console.log("success");
              db = request.result;
            }
            
        }
    },

    appendBasicData: function() {
        var db;
        var request = this.idxedDB.open('DiaryDB', '2');

        var temporaryData = [
            {
                id: 1,
                content: "간식을 조금 늦게 줬더니 토라진 표정을 짓고 있다.",
                weight: 6800,
                date: "2023-01-07",
                thumbnail: BlobData[0],
            },
            {
                id: 2,
                content: "오늘도 산책과 운동을 마치고 씩씩하게 쉬는 중이다.",
                weight: 7050,
                date: "2023-01-08",
                thumbnail: BlobData[1],
            },
            {
                id: 3,
                content: "창밖을 구경하다가 이름을 부르니 빤히 쳐다본다.",
                weight: 7250,
                date: "2023-01-10",
                thumbnail: BlobData[2],
            },
            {
                id: 4,
                content: "화분 옆에서 장난치다가 흙을 쏟아놓고 깜짝 놀랐다.",
                weight: 7500,
                date: "2023-01-12",
                thumbnail: BlobData[3],
            },
            {
                id: 5,
                content: "새로운 사료로 바꾼 뒤 밥그릇을 깨끗하게 비웠다.",
                weight: 7700,
                date: "2023-01-15",
                thumbnail: BlobData[4],
            },
            {
                id: 6,
                content: "오후에 햇볕이 잘 드는 거실에서 한참 낮잠을 잤다.",
                weight: 7950,
                date: "2023-01-18",
                thumbnail: BlobData[0],
            },
            {
                id: 7,
                content: "병원 정기 검진에서 건강 상태가 양호하다는 이야기를 들었다.",
                weight: 8200,
                date: "2023-01-21",
                thumbnail: BlobData[2],
            },
        ]

        if (!this.idxedDB) {
            window.alert('해당 브라우저에서는 indexedDB를 지원하지 않습니다.');
        } else {
            request.onerror = function(event) {
                alert('Database error: ' + event.target.errorCode);
            }
    
            request.onsuccess = function(event) {
                db = request.result;
                var postObjectStore = db.transaction(["post"], "readwrite");
                postObjectStore.oncomplete = function(event) {
                    console.log('done');
                }
                postObjectStore.onerror = function(event) {
                    console.log('fail');
                }

                var objectStore = postObjectStore.objectStore('post');
                for(var data of temporaryData) {
                    request = objectStore.add(data);
                    request.onsuccess = function(event) {
                        console.log(event.target.result);
                    }
                }

                
            }
        }
    },  

    appendBasicUserData: function() {
        var db;
        var request = this.idxedDB.open('DiaryDB', '2');

        if (!this.idxedDB) {
            window.alert('해당 브라우저에서는 indexedDB를 지원하지 않습니다.');
        } else {
            request.onerror = function(event) {
                alert('Database error: ' + event.target.errorCode);
            }
    
            request.onsuccess = function(event) {
                db = request.result;
                var postObjectStore = db.transaction(["user"], "readwrite");
                postObjectStore.oncomplete = function(event) {
                    console.log('done');
                }
                postObjectStore.onerror = function(event) {
                    console.log('fail');
                }

                var objectStore = postObjectStore.objectStore('user');
                request = objectStore.add({id:1, name:"흰둥이", species:"잡종", birth:"1990-08-08"});
                request.onsuccess = function(event) {
                    console.log(event.target.result);
                }     
            }
        }
    },


    appendData: function(content, weight, date, thumbnail) {
        var db;
        var request = this.idxedDB.open('DiaryDB', '2');

        if (!this.idxedDB) {
            window.alert('해당 브라우저에서는 indexedDB를 지원하지 않습니다.');
        } else {
            request.onerror = function(event) {
                alert('Database error: ' + event.target.errorCode);
            }
    
            request.onsuccess = function(event) {
                db = request.result;
                var postObjectStore = db.transaction(["post"], "readwrite");
                postObjectStore.oncomplete = function(event) {
                    console.log('done');
                }
                postObjectStore.onerror = function(event) {
                    console.log('fail');
                }

                var objectStore = postObjectStore.objectStore('post');

                request = objectStore.add({content:content, weight:weight, date:date, thumbnail:thumbnail});
                request.onsuccess = function(event) {
                    console.log(event.target.result);
                }


                
            }
        }
    },  

    selectOneIndexedDB: function(key, callback) {
        var request = this.idxedDB.open('DiaryDB', '2');
    
        request.onerror = function(event) {
            console.log(event.target.errorCode);
        }

        request.onsuccess = function(event) {
            var db = request.result;
            var transaction = db.transaction(['post']);
            
            transaction.onerror = function(event) {
                console.log('fail');
            }

            transaction.oncomplete = function(event) {
                console.log('done');
            }
            
            var objectStore = transaction.objectStore('post');
            request = objectStore.get(key);
            request.onsuccess = function(event) {
                var result = event.target.result;
            }
        }
    },

    selectAllIndexedDB: function() {
        var postList = [];
        var request = this.idxedDB.open('DiaryDB', '2');
    
        request.onerror = function(event) {
            console.log(event.target.errorCode);
        }

        request.onsuccess = function(event) {
            var db = request.result;
            var transaction = db.transaction(['post']);
            
            transaction.onerror = function(event) {
                console.log('fail');
            }
            transaction.oncomplete = function(event) {
                console.log('done');
            }
            
            var objectStore = transaction.objectStore('post');
            request = objectStore.openCursor();

            request.onsuccess = function(event) {
                var cursor = event.target.result;
                if(cursor) {
                    request = objectStore.get(cursor.key);
                    request.onsuccess = function(event) {
                        console.log(event.target.result);
                        postList.push(event.target.result)
                    }
                    cursor.continue();
                }
            }
        }
    },

    updateIndexedDB: function(key, value) {
        var db;
        var request = this.idxedDB.open('DiaryDB', '2');

        if (!this.idxedDB) {
            window.alert('해당 브라우저에서는 indexedDB를 지원하지 않습니다.');
        } else {
            request.onerror = function(event) {
                alert('Database error: ' + event.target.errorCode);
            }
    
            request.onsuccess = function(event) {
                db = request.result;
                var postObjectStore = db.transaction(["post"], "readwrite");
                postObjectStore.oncomplete = function(event) {
                    console.log('done');
                }
                postObjectStore.onerror = function(event) {
                    console.log('fail');
                }

                var objectStore = postObjectStore.objectStore('post');
                request = objectStore.get(key);
                request.onsuccess = function(event) {
                    var data = event.target.result;
                    data = value;
                    data.id = key
                    var updateRequest = objectStore.put(data);
                    updateRequest.onerror = function(event) {
                        console.log('update error');
                    }

                    updateRequest.onsuccess = function(event) {
                        console.log('update success');
                    }
                }

                
            }
        }
    }, 

    updateUserDB: function(value) {
        var db;
        var request = this.idxedDB.open('DiaryDB', '2');

        if (!this.idxedDB) {
            window.alert('해당 브라우저에서는 indexedDB를 지원하지 않습니다.');
        } else {
            request.onerror = function(event) {
                alert('Database error: ' + event.target.errorCode);
            }
    
            request.onsuccess = function(event) {
                db = request.result;
                var postObjectStore = db.transaction(["user"], "readwrite");
                postObjectStore.oncomplete = function(event) {
                    console.log('done');
                }
                postObjectStore.onerror = function(event) {
                    console.log('fail');
                }

                var objectStore = postObjectStore.objectStore('user');
                request = objectStore.get(1);
                request.onsuccess = function(event) {
                    var data = event.target.result;
                    data = value;
                    data.id = 1
                    var updateRequest = objectStore.put(data);
                    updateRequest.onerror = function(event) {
                        console.log('update error');
                    }

                    updateRequest.onsuccess = function(event) {
                        console.log('update success');
                    }
                }

                
            }
        }
    }, 

    deleteIndexedDB(key) {
        var db;
        var request = this.idxedDB.open('DiaryDB', '2');

        if (!this.idxedDB) {
            window.alert('해당 브라우저에서는 indexedDB를 지원하지 않습니다.');
        } else {
            request.onerror = function(event) {
                alert('Database error: ' + event.target.errorCode);
            }
    
            request.onsuccess = function(event) {
                db = request.result;
                var postObjectStore = db.transaction(["post"], "readwrite");
                postObjectStore.oncomplete = function(event) {
                    console.log('done');
                }

                postObjectStore.onerror = function(event) {
                    console.log('fail');
                }

                var objectStore = postObjectStore.objectStore('post');
                var deleteRequest = objectStore.delete(key);
                deleteRequest.onsuccess = function(event) {
                    console.log("deleted");
                }      
            }
        }
    },
};

export default DBControler;

