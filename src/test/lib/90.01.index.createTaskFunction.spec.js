/**
 *  src/test/lib/90.01.index.createTaskFunction.spec.js: grunt-nyc-mocha
 *
 *  Tests of the module 'lib/index.js'.
 *
 *  Covers:
 *  - exports
 *  - parameters of function 'createTaskFunction' (null/undefined)
 *  - function 'createTaskFunction'
 *  - function 'registerMultiTask'
 *
 *//*
 *  Issues:
 *  - #1 1.3.0 marks nyc_mocha tasks complete before the spawned test process finishes
 *  - #80 test: use explicit Promise chains instead of async tests
 *  - #126 docs: unify the file headers and remove outdated comments
 *  - #201 fix: --stack does not show the stack trace of the error
 *
 *  © 2019 - 2026, db-developer.
 *  Licensed under the MIT license.
 *
 *  Contributors: db-developer
 *
 *  Distributed  WITHOUT  ANY WARRANTY;  without  even the  implied
 *  warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.
 */
"use strict";

const expect     = require( "expect.js"  );
const path       = require( "node:path"  );
const proxyquire = require( "proxyquire" );

describe( `${ path.relative( process.cwd(), __filename )} - Testing module 'lib/index.js'`, () => {
  const index = require( "../../lib/index" );

  // grunt stub: records every call of grunt.log.error
  function gruntstub() {
    const errors = [ ];
    return { errors, log: { error: ( error ) => { errors.push( error ); }}};
  }

  // task stub: records the calls of task.async() and of the done callback
  function taskstub() {
    const calls = { async: 0, done: [ ]};
    let   ondone;
    const finished = new Promise(( resolve ) => { ondone = resolve; });
    const task = {
      async: () => {
        calls.async++;
        return ( ...args ) => { calls.done.push( args ); ondone( args ); };
      }
    };
    return { calls, finished, task };
  }

  // run stub: returns a promise the test settles itself
  function deferredrun() {
    const deferred = { calls: [ ]};
    deferred.promise = new Promise(( resolve, reject ) => {
      deferred.resolve = resolve;
      deferred.reject  = reject;
    });
    deferred.run = ( grunt, task ) => { deferred.calls.push({ grunt, task }); return deferred.promise; };
    return deferred;
  }

  // lets pending promise callbacks run
  const tick = () => new Promise(( resolve ) => { setImmediate( resolve ); });

  describe( "Testing exports of module 'lib'", () => {
    it( "Function 'createTaskFunction' should exist", () => {
        expect( index.createTaskFunction ).not.to.be( undefined  );
        expect( index.createTaskFunction ).not.to.be( null       );
        expect( index.createTaskFunction ).to.be.a(   "function" );
    });
  });

  describe( "Testing parameters of function 'createTaskFunction' (null/undefined)", () => {
    it( "should throw TypeError if 'grunt' is undefined", () => {
        expect(() => { index.createTaskFunction( undefined ); }).to.throwException(( error ) => {
          expect( error ).to.be.a( TypeError );
        });
    });
    it( "should throw TypeError if 'grunt' is null", () => {
        expect(() => { index.createTaskFunction( null ); }).to.throwException(( error ) => {
          expect( error ).to.be.a( TypeError );
        });
    });
    [ undefined, null ].forEach(( value ) => {
      it( `should use 'tasks.runTask' if 'run' is ${ value }`, ( done ) => {
          const calls  = [ ];
          const stub   = proxyquire( "../../lib/index", {
            "./tasks": { runTask: ( grunt, task ) => { calls.push({ grunt, task }); return Promise.resolve(); }}
          });
          const grunt  = gruntstub();
          const t      = taskstub();
          stub.createTaskFunction( grunt, value ).call( t.task );
          t.finished
            .then(() => {
              expect( calls.length     ).to.be( 1      );
              expect( calls[ 0 ].grunt ).to.be( grunt  );
              expect( calls[ 0 ].task  ).to.be( t.task );
              done();
            })
            .catch(( error ) => { done( error ); });
      });
    });
  });

  describe( "Testing function 'createTaskFunction' of module 'lib'", () => {
    it( "should return a function", () => {
        expect( index.createTaskFunction( gruntstub(), deferredrun().run )).to.be.a( "function" );
    });
    it( "should call 'task.async()' when the task runs", () => {
        const t = taskstub();
        index.createTaskFunction( gruntstub(), deferredrun().run ).call( t.task );
        expect( t.calls.async ).to.be( 1 );
    });
    it( "should pass 'grunt' and the task to 'run'", () => {
        const grunt    = gruntstub();
        const deferred = deferredrun();
        const t        = taskstub();
        index.createTaskFunction( grunt, deferred.run ).call( t.task );
        expect( deferred.calls.length     ).to.be( 1      );
        expect( deferred.calls[ 0 ].grunt ).to.be( grunt  );
        expect( deferred.calls[ 0 ].task  ).to.be( t.task );
    });
    it( "should not finish the task before 'run' has settled", ( done ) => {
        const deferred = deferredrun();
        const t        = taskstub();
        index.createTaskFunction( gruntstub(), deferred.run ).call( t.task );
        tick()
          .then(() => {
            expect( t.calls.done.length ).to.be( 0 );
            deferred.resolve();
            return t.finished;
          })
          .then(() => {
            expect( t.calls.done.length ).to.be( 1 );
            done();
          })
          .catch(( error ) => { done( error ); });
    });
    it( "should call 'done()' without arguments if 'run' resolves", ( done ) => {
        const grunt    = gruntstub();
        const deferred = deferredrun();
        const t        = taskstub();
        index.createTaskFunction( grunt, deferred.run ).call( t.task );
        deferred.resolve( "some result" );
        t.finished
          .then(( args ) => {
            expect( args          ).to.eql( [ ] );
            expect( grunt.errors  ).to.eql( [ ] );
            done();
          })
          .catch(( error ) => { done( error ); });
    });
    it( "should call 'done( error )' without logging the error if 'run' rejects", ( done ) => {
        const grunt    = gruntstub();
        const deferred = deferredrun();
        const t        = taskstub();
        const error    = new Error( "spawn failed" );
        index.createTaskFunction( grunt, deferred.run ).call( t.task );
        deferred.reject( error );
        t.finished
          .then(( args ) => {
            expect( args.length  ).to.be( 1     );
            expect( args[ 0 ]    ).to.be( error );
            expect( grunt.errors ).to.eql( [ ] );
            done();
          })
          .catch(( error ) => { done( error ); });
    });
    [ undefined, null, false, "", "some reason" ].forEach(( reason ) => {
      it( `should wrap the reason in an Error if 'run' rejects with ${ JSON.stringify( reason )}`, ( done ) => {
          const deferred = deferredrun();
          const t        = taskstub();
          index.createTaskFunction( gruntstub(), deferred.run ).call( t.task );
          deferred.reject( reason );
          t.finished
            .then(( args ) => {
              expect( args.length       ).to.be( 1 );
              expect( args[ 0 ]         ).to.be.an( Error );
              expect( args[ 0 ].message ).to.be( String( reason ));
              done();
            })
            .catch(( error ) => { done( error ); });
      });
    });
  });

  describe( "Testing function 'registerMultiTask' of module 'lib'", () => {
    it( "should register a task function created by 'createTaskFunction'", ( done ) => {
        let   taskfunction;
        const grunt = gruntstub();
        grunt.registerMultiTask = ( name, description, fn ) => { taskfunction = fn; };
        index.registerMultiTask( grunt );
        expect( taskfunction ).to.be.a( "function" );
        const t = taskstub();
        taskfunction.call( t.task );
        expect( t.calls.async ).to.be( 1 );
        // the task stub has no options, so the real 'tasks.runTask' rejects
        t.finished
          .then(( args ) => {
            expect( args.length ).to.be( 1 );
            expect( args[ 0 ]   ).to.be.an( Error );
            done();
          })
          .catch(( error ) => { done( error ); });
    });
  });
});
